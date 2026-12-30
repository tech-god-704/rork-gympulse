/**
 * What Pro unlocks, and the pricing math the paywall shows. No React or SDK
 * imports, so all of it can be tested directly. To change what's free, edit the
 * two constants below and the feature list in app/paywall.tsx.
 *
 * Two promises worth keeping: logging and history are never locked, and nothing
 * someone already added is ever taken away.
 */
import type { WorkoutSplitId } from "@/mocks/exercises";
import type { PremiumStatus, SubscriptionPlan } from "@/types";

/** The RevenueCat entitlement identifier. */
export const ENTITLEMENT = "pro";

export const FREE_SPLITS: readonly WorkoutSplitId[] = ["start_strong", "build_muscle", "full_body", "upper_lower"];
export const FREE_ROUTINE_LIMIT = 6;

export function isSplitLocked(id: WorkoutSplitId, locked: boolean): boolean {
  return locked && !FREE_SPLITS.includes(id);
}

/** Whether `adding` more routines fits in the free plan. */
export function canAddRoutines(current: number, adding: number, locked: boolean): boolean {
  return !locked || current + adding <= FREE_ROUTINE_LIMIT;
}

/** Demos for moves in your own routines are always free, so form help is never locked mid-workout. */
export function canWatchDemo(slug: string, ownSlugs: ReadonlySet<string>, locked: boolean): boolean {
  return !locked || ownSlugs.has(slug);
}

/** Which plan a store product belongs to, from its identifier. */
export function planFromProduct(productId: string): SubscriptionPlan | null {
  const id = productId.toLowerCase();
  if (id.includes("lifetime")) return "lifetime";
  if (id.includes("year") || id.includes("annual")) return "yearly";
  if (id.includes("month")) return "monthly";
  return null;
}

type Entitlement = Pick<PremiumStatus, "isPremium" | "plan" | "subscribedAt" | "renews" | "expiresAt">;

interface ActiveEntitlement {
  productIdentifier: string;
  originalPurchaseDate: string;
  expirationDate: string | null;
  willRenew: boolean;
}

/** Translates RevenueCat's answer into what the app stores. */
export function entitlementFrom(active: Record<string, ActiveEntitlement | undefined>): Entitlement {
  const e = active[ENTITLEMENT];
  if (!e) return { isPremium: false, plan: null, subscribedAt: null, renews: false, expiresAt: null };
  return {
    isPremium: true,
    plan: planFromProduct(e.productIdentifier),
    subscribedAt: e.originalPurchaseDate,
    renews: e.willRenew,
    expiresAt: e.expirationDate,
  };
}

const DAYS_IN: Record<string, number> = { DAY: 1, WEEK: 7, MONTH: 30, YEAR: 365 };

/** Length of a free trial in days, or 0 when the offer isn't free. */
export function trialDays(intro: { price: number; cycles: number; periodUnit: string; periodNumberOfUnits: number } | null | undefined): number {
  if (!intro || intro.price !== 0) return 0;
  return Math.max(1, intro.cycles) * intro.periodNumberOfUnits * (DAYS_IN[intro.periodUnit.toUpperCase()] ?? 0);
}

/** Whole-percent saving of a year paid up front against twelve months, or 0 if there isn't one. */
export function yearlySaving(monthly: number | undefined, yearly: number | undefined): number {
  if (!monthly || !yearly || monthly <= 0) return 0;
  return Math.max(0, Math.floor((1 - yearly / (monthly * 12)) * 100));
}
