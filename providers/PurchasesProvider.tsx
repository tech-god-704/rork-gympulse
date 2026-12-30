import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Linking, Platform } from "react-native";
import Purchases, { INTRO_ELIGIBILITY_STATUS, LOG_LEVEL, PURCHASES_ERROR_CODE, type CustomerInfo, type PurchasesPackage } from "react-native-purchases";
import { storeConfig } from "@/constants/purchases";
import { useGym } from "@/providers/GymProvider";
import type { SubscriptionPlan } from "@/types";
import { entitlementFrom, trialDays, yearlySaving } from "@/utils/pro";

export interface StorePlan {
  key: SubscriptionPlan;
  /** Formatted by the store, in the buyer's own currency. */
  price: string;
  perWeek: string | null;
  /** 0 unless the store confirms this person gets a free trial. */
  trialDays: number;
  /** Percent saved against paying monthly; only set on the yearly plan. */
  saving: number;
}

export type PurchaseResult = { status: "done" | "cancelled" | "pending" | "nothing" } | { status: "error"; message: string };

interface PurchasesValue {
  isPro: boolean;
  /** True when Pro features should be locked: Pro can be bought here, and this person hasn't. */
  locked: boolean;
  /** Null until loaded, empty if the store has nothing to sell. */
  plans: StorePlan[] | null;
  plansFailed: boolean;
  loadPlans: () => Promise<void>;
  buy: (plan: SubscriptionPlan) => Promise<PurchaseResult>;
  restore: () => Promise<PurchaseResult>;
  manage: () => Promise<void>;
}

const PurchasesContext = createContext<PurchasesValue | null>(null);

const store = storeConfig();
let configured: boolean | null = null;

/** Sets the SDK up once. Returns false where purchases can't work, which leaves everything unlocked. */
function configure(): boolean {
  if (configured !== null) return configured;
  if (!store) return (configured = false);
  try {
    void Purchases.setLogLevel(__DEV__ ? LOG_LEVEL.WARN : LOG_LEVEL.ERROR).catch(() => {});
    Purchases.configure({ apiKey: store.apiKey });
    configured = true;
  } catch {
    configured = false;
  }
  return configured;
}

function describeError(e: unknown): PurchaseResult {
  const err = e as { code?: string; userCancelled?: boolean | null };
  if (err?.userCancelled || err?.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return { status: "cancelled" };
  switch (err?.code) {
    case PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR:
      return { status: "pending" };
    case PURCHASES_ERROR_CODE.NETWORK_ERROR:
    case PURCHASES_ERROR_CODE.OFFLINE_CONNECTION_ERROR:
      return { status: "error", message: "You seem to be offline. Check your connection and try again." };
    case PURCHASES_ERROR_CODE.PURCHASE_NOT_ALLOWED_ERROR:
      return { status: "error", message: "Purchases are turned off on this device. Check Screen Time or your store settings." };
    case PURCHASES_ERROR_CODE.PRODUCT_ALREADY_PURCHASED_ERROR:
      return { status: "error", message: "You already own this. Tap Restore purchases to unlock it here." };
    default:
      return { status: "error", message: "The store couldn't finish that. You haven't been charged; please try again." };
  }
}

export function PurchasesProvider({ children }: { children: React.ReactNode }) {
  const { premium, isLoading, syncEntitlement } = useGym();
  const [supported] = useState(configure);
  const [plans, setPlans] = useState<StorePlan[] | null>(null);
  const [plansFailed, setPlansFailed] = useState(false);
  const packages = useRef<Partial<Record<SubscriptionPlan, PurchasesPackage>>>({});

  const apply = useCallback(
    (info: CustomerInfo) => {
      const entitlement = entitlementFrom(info.entitlements.active, store?.entitlement ?? "");
      syncEntitlement(entitlement);
      return entitlement.isPremium;
    },
    [syncEntitlement],
  );

  // The store is the authority on who has Pro. Wait for saved data first, so an
  // old saved value can't overwrite a fresh answer. If the lookup fails (offline
  // at launch) the last known answer stands.
  useEffect(() => {
    if (!supported || isLoading) return;
    const onChange = (info: CustomerInfo) => void apply(info);
    Purchases.addCustomerInfoUpdateListener(onChange);
    Purchases.getCustomerInfo().then(onChange, () => {});
    return () => {
      Purchases.removeCustomerInfoUpdateListener(onChange);
    };
  }, [supported, isLoading, apply]);

  const loadPlans = useCallback(async () => {
    if (!supported || !store) return;
    setPlansFailed(false);
    try {
      const offering = (await Purchases.getOfferings()).all[store.offering];
      const found: Partial<Record<SubscriptionPlan, PurchasesPackage>> = {};
      if (offering?.annual) found.yearly = offering.annual;
      if (offering?.monthly) found.monthly = offering.monthly;
      if (offering?.lifetime) found.lifetime = offering.lifetime;
      packages.current = found;

      // Apple decides who gets a trial (one per person). Never promise one it hasn't confirmed.
      const ids = [found.yearly, found.monthly].flatMap((p) => (p ? [p.product.identifier] : []));
      const eligibility =
        Platform.OS === "ios" && ids.length > 0 ? await Purchases.checkTrialOrIntroductoryPriceEligibility(ids).catch(() => ({}) as never) : null;
      const trialFor = (p: PurchasesPackage) =>
        eligibility && eligibility[p.product.identifier]?.status !== INTRO_ELIGIBILITY_STATUS.INTRO_ELIGIBILITY_STATUS_ELIGIBLE
          ? 0
          : trialDays(p.product.introPrice);

      const saving = yearlySaving(found.monthly?.product.price, found.yearly?.product.price);
      const next = (["yearly", "monthly", "lifetime"] as const).flatMap((key): StorePlan[] => {
        const p = found[key];
        if (!p) return [];
        return [
          {
            key,
            price: p.product.priceString,
            perWeek: key === "yearly" ? p.product.pricePerWeekString : null,
            trialDays: key === "lifetime" ? 0 : trialFor(p),
            saving: key === "yearly" ? saving : 0,
          },
        ];
      });
      setPlans(next);
      setPlansFailed(next.length === 0);
    } catch {
      setPlansFailed(true);
    }
  }, [supported]);

  const buy = useCallback(
    async (plan: SubscriptionPlan): Promise<PurchaseResult> => {
      const pkg = packages.current[plan];
      if (!pkg) return { status: "error", message: "That plan isn't available right now. Please try again in a moment." };
      try {
        const { customerInfo } = await Purchases.purchasePackage(pkg);
        // Paid but not unlocked yet means the store is still processing it; the listener finishes the job.
        return apply(customerInfo) ? { status: "done" } : { status: "pending" };
      } catch (e) {
        return describeError(e);
      }
    },
    [apply],
  );

  const restore = useCallback(async (): Promise<PurchaseResult> => {
    if (!supported) return { status: "nothing" };
    try {
      return apply(await Purchases.restorePurchases()) ? { status: "done" } : { status: "nothing" };
    } catch (e) {
      return describeError(e);
    }
  }, [supported, apply]);

  const manage = useCallback(async () => {
    try {
      if (Platform.OS === "ios") await Purchases.showManageSubscriptions();
      else {
        const { managementURL } = await Purchases.getCustomerInfo();
        if (managementURL) await Linking.openURL(managementURL);
      }
    } catch {
      await Linking.openURL("https://apps.apple.com/account/subscriptions").catch(() => {});
    }
  }, []);

  const isPro = premium.isPremium;
  const value = useMemo<PurchasesValue>(
    () => ({ isPro, locked: supported && !isPro, plans, plansFailed, loadPlans, buy, restore, manage }),
    [isPro, supported, plans, plansFailed, loadPlans, buy, restore, manage],
  );
  return <PurchasesContext.Provider value={value}>{children}</PurchasesContext.Provider>;
}

export function usePurchases(): PurchasesValue {
  const value = useContext(PurchasesContext);
  if (!value) throw new Error("usePurchases must be used inside PurchasesProvider");
  return value;
}
