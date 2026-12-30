import React, { useEffect, useState, useMemo } from "react";
import { ActivityIndicator, Linking, View, StyleSheet, ScrollView, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { X, LayoutGrid, PlayCircle, TrendingUp, Dumbbell, Check, type LucideIcon } from "lucide-react-native";
import { useRouter } from "expo-router";
import { Text } from "@/components/ui/Text";
import PressableScale from "@/components/ui/PressableScale";
import FadeIn from "@/components/ui/FadeIn";
import HeroBackdrop from "@/components/ui/HeroBackdrop";
import Wordmark from "@/components/ui/Wordmark";
import { useTheme } from "@/providers/ThemeProvider";
import { type ColorScheme } from "@/constants/colors";
import { Brand } from "@/constants/brand";
import { card, glow, gradient } from "@/constants/theme";
import { useGym } from "@/providers/GymProvider";
import { usePurchases, type PurchaseResult, type StorePlan } from "@/providers/PurchasesProvider";
import { useDialog } from "@/components/ui/Dialog";
import { TERMS_URL } from "@/constants/purchases";
import { FREE_ROUTINE_LIMIT } from "@/utils/pro";
import { SubscriptionPlan } from "@/types";
import { WORKOUT_SPLITS } from "@/mocks/exercises";
import { useExerciseLibrary } from "@/hooks/useExerciseVideos";
import { haptic } from "@/utils/haptics";

const PLAN_LABELS: Record<SubscriptionPlan, { name: string; per: string }> = {
  yearly: { name: "Annual", per: "/ year" },
  monthly: { name: "Monthly", per: "/ month" },
  lifetime: { name: "Lifetime", per: "once" },
};

/** The small line under a plan's name. Only says "free" when the store confirmed the trial. */
function planDetail(plan: StorePlan): string {
  if (plan.key === "lifetime") return "Pay once, yours forever";
  const parts = [plan.perWeek ? `${plan.perWeek} a week` : null, plan.trialDays > 0 ? `${plan.trialDays} days free` : null];
  return parts.filter(Boolean).join(" · ") || "Cancel anytime";
}

export default function PaywallScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { dismissPaywall } = useGym();
  const { demoCount } = useExerciseLibrary();
  const { isPro, plans, plansFailed, loadPlans, buy, restore } = usePurchases();
  const dialog = useDialog();

  const [selected, setSelected] = useState<SubscriptionPlan>("yearly");
  const [busy, setBusy] = useState<"buy" | "restore" | null>(null);

  useEffect(() => {
    void loadPlans();
  }, [loadPlans]);

  const features: { title: string; desc: string; Icon: LucideIcon }[] = [
    { title: "Every program", desc: `All ${WORKOUT_SPLITS.length} splits, added in one tap`, Icon: LayoutGrid },
    { title: "The full demo library", desc: `Watch ${demoCount > 0 ? `all ${demoCount} moves` : "every move"}, not just the ones in your plan`, Icon: PlayCircle },
    { title: "Strength trends for every lift", desc: "Week by week, not just your top one", Icon: TrendingUp },
    { title: "Unlimited routines", desc: `Go past the ${FREE_ROUTINE_LIMIT} on the free plan`, Icon: Dumbbell },
  ];

  const plan = plans?.find((p) => p.key === selected) ?? plans?.[0];
  const labels = plan ? PLAN_LABELS[plan.key] : null;

  const finish = (result: PurchaseResult, source: "buy" | "restore") => {
    setBusy(null);
    if (result.status === "done") {
      haptic.success();
      router.back();
    } else if (result.status === "pending") {
      dialog.alert("Waiting for approval", "Your purchase is being processed. Pro unlocks by itself as soon as the store confirms it.");
    } else if (result.status === "nothing") {
      dialog.alert("Nothing to restore", "We couldn't find a Pro purchase on this store account. If you bought it with a different one, sign in to that account and try again.");
    } else if (result.status === "error") {
      dialog.alert(source === "buy" ? "Purchase didn't go through" : "Couldn't restore", result.message);
    }
  };

  const handleSubscribe = async () => {
    if (!plan || busy) return;
    haptic.medium();
    setBusy("buy");
    finish(await buy(plan.key), "buy");
  };

  const handleRestore = async () => {
    if (busy) return;
    haptic.light();
    setBusy("restore");
    finish(await restore(), "restore");
  };

  const handleDismiss = () => {
    haptic.light();
    if (!isPro) dismissPaywall();
    router.back();
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false} bounces={false}>
        <View style={[styles.hero, { paddingTop: insets.top + 26 }]}>
          <HeroBackdrop tone="ink" />
          <View style={styles.titleRow}>
            <Wordmark size={34} onInk />
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          </View>
          <Text style={styles.heroSub}>Unlock everything. Then lock in.</Text>

          <View style={styles.features}>
            {features.map(({ title, desc, Icon }, i) => (
              <FadeIn key={title} delay={80 + i * 60} style={styles.feature}>
                <View style={styles.featureIcon}>
                  <Icon size={19} color={Brand.volt} strokeWidth={2.3} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.featureTitle}>{title}</Text>
                  <Text style={styles.featureDesc}>{desc}</Text>
                </View>
              </FadeIn>
            ))}
          </View>
        </View>

        <View style={styles.body}>
          {plans && plans.length > 0 && plan && labels ? (
            <>
              <View style={styles.plans} accessibilityRole="radiogroup">
                {plans.map((p) => {
                  const on = plan.key === p.key;
                  const { name, per } = PLAN_LABELS[p.key];
                  return (
                    <PressableScale
                      key={p.key}
                      style={[styles.plan, on && styles.planOn]}
                      scaleTo={0.98}
                      haptic="select"
                      onPress={() => setSelected(p.key)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: on }}
                      accessibilityLabel={`${name}, ${p.price} ${per}. ${planDetail(p)}`}
                      testID={`plan-${p.key}`}
                    >
                      <View style={[styles.radio, on ? { borderColor: colors.primaryFill, backgroundColor: colors.primaryFill } : { borderColor: colors.fillStrong }]}>
                        {on && <Check size={13} color={colors.onPrimary} strokeWidth={3.4} />}
                      </View>
                      <View style={styles.flex}>
                        <Text style={styles.planName}>{name}</Text>
                        <Text style={styles.planSub}>{planDetail(p)}</Text>
                      </View>
                      <View style={styles.priceCol}>
                        <Text style={styles.planPrice}>{p.price}</Text>
                        <Text style={styles.planPer}>{per}</Text>
                      </View>
                      {p.saving > 0 && (
                        <LinearGradient colors={gradient("bar", colors)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
                          <Text style={styles.badgeText}>Best value · Save {p.saving}%</Text>
                        </LinearGradient>
                      )}
                    </PressableScale>
                  );
                })}
              </View>

              <PressableScale
                onPress={() => void handleSubscribe()}
                disabled={busy !== null}
                style={[styles.ctaWrap, glow(Brand.ink, colors, 0.24)]}
                accessibilityRole="button"
                accessibilityState={{ busy: busy === "buy" }}
                testID="paywall-cta"
              >
                <LinearGradient colors={gradient("cta", colors)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cta}>
                  <Text style={styles.ctaText}>
                    {busy === "buy"
                      ? "Processing…"
                      : plan.key === "lifetime"
                        ? `Buy Lifetime · ${plan.price}`
                        : plan.trialDays > 0
                          ? `Start ${plan.trialDays}-day free trial`
                          : `Subscribe · ${plan.price} ${labels.per}`}
                  </Text>
                </LinearGradient>
              </PressableScale>
              <Text style={styles.note}>
                {plan.key === "lifetime"
                  ? "One payment. No subscription."
                  : `${plan.trialDays > 0 ? `Free for ${plan.trialDays} days, then ` : ""}${plan.price} ${labels.per}. Renews automatically until you cancel, which you can do anytime in your store account at least 24 hours before the renewal date.`}
              </Text>
            </>
          ) : plansFailed ? (
            <View style={styles.failed}>
              <Text style={styles.failedTitle}>Couldn&apos;t load the plans</Text>
              <Text style={styles.note}>Check your connection and try again. Nothing in your free plan is affected.</Text>
              <PressableScale onPress={() => void loadPlans()} style={styles.retry} accessibilityRole="button" testID="paywall-retry">
                <Text style={styles.retryText}>Try again</Text>
              </PressableScale>
            </View>
          ) : (
            <View style={styles.failed} accessible accessibilityLabel="Loading plans">
              <ActivityIndicator color={colors.primary} />
            </View>
          )}

          <View style={styles.links}>
            <Pressable onPress={() => void handleRestore()} disabled={busy !== null} style={styles.link} accessibilityRole="button" testID="paywall-restore">
              <Text style={styles.linkText}>{busy === "restore" ? "Restoring…" : "Restore purchases"}</Text>
            </Pressable>
            <Pressable onPress={() => void Linking.openURL(TERMS_URL)} style={styles.link} accessibilityRole="link">
              <Text style={styles.linkText}>Terms</Text>
            </Pressable>
            <Pressable onPress={() => router.push("/privacy")} style={styles.link} accessibilityRole="link">
              <Text style={styles.linkText}>Privacy</Text>
            </Pressable>
          </View>

          <Pressable onPress={handleDismiss} style={styles.later} accessibilityRole="button" hitSlop={6}>
            <Text style={styles.laterText}>Not now</Text>
          </Pressable>
        </View>
      </ScrollView>

      <PressableScale
        style={[styles.close, { top: insets.top + 12 }]}
        onPress={handleDismiss}
        accessibilityRole="button"
        accessibilityLabel="Close and continue without Pro"
      >
        <X size={20} color="#fff" strokeWidth={2.6} />
      </PressableScale>
    </View>
  );
}

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1, minWidth: 0 },
    hero: { paddingHorizontal: 24, paddingBottom: 30, gap: 6, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, overflow: "hidden" },
    close: {
      position: "absolute",
      right: 16,
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: "rgba(255,255,255,0.14)",
      alignItems: "center",
      justifyContent: "center",
    },
    titleRow: { flexDirection: "row", alignItems: "center", gap: 10 },
    proBadge: { backgroundColor: Brand.volt, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
    proBadgeText: { fontSize: 14, fontWeight: "800", letterSpacing: 1.2, color: Brand.ink },
    heroSub: { fontSize: 16, fontWeight: "600", color: "rgba(255,255,255,0.82)" },
    features: { gap: 14, marginTop: 20 },
    feature: { flexDirection: "row", alignItems: "center", gap: 13 },
    featureIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.13)", alignItems: "center", justifyContent: "center" },
    featureTitle: { fontSize: 15, fontWeight: "800", letterSpacing: -0.2, color: "#fff" },
    featureDesc: { fontSize: 13, fontWeight: "500", color: "rgba(255,255,255,0.72)", marginTop: 1 },
    body: { paddingTop: 26, paddingHorizontal: 20, gap: 12 },
    plans: { gap: 10, marginBottom: 6 },
    plan: {
      ...card(colors, 22),
      minHeight: 74,
      paddingVertical: 13,
      paddingHorizontal: 16,
      borderWidth: 2,
      borderColor: "transparent",
      flexDirection: "row",
      alignItems: "center",
      gap: 13,
    },
    planOn: { borderColor: colors.primaryFill, backgroundColor: colors.selected },
    radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: "center", justifyContent: "center" },
    planName: { fontSize: 17, fontWeight: "800", letterSpacing: -0.3, color: colors.text },
    planSub: { fontSize: 12, fontWeight: "600", color: colors.textTertiary, marginTop: 2 },
    priceCol: { alignItems: "flex-end" },
    planPrice: { fontSize: 18, fontWeight: "800", letterSpacing: -0.4, color: colors.text, fontVariant: ["tabular-nums"] },
    planPer: { fontSize: 11, fontWeight: "700", color: colors.textTertiary },
    badge: { position: "absolute", top: -11, right: 16, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
    badgeText: { fontSize: 10, fontWeight: "800", letterSpacing: 0.7, textTransform: "uppercase", color: colors.onPrimary },
    ctaWrap: { borderRadius: 20 },
    cta: { height: 60, borderRadius: 20, alignItems: "center", justifyContent: "center" },
    ctaText: { fontSize: 17, fontWeight: "800", color: colors.onPrimary },
    note: { textAlign: "center", fontSize: 13, fontWeight: "500", lineHeight: 18, color: colors.textTertiary },
    failed: { minHeight: 180, alignItems: "center", justifyContent: "center", gap: 10, paddingHorizontal: 12 },
    failedTitle: { fontSize: 18, fontWeight: "800", letterSpacing: -0.4, color: colors.text },
    retry: { height: 48, paddingHorizontal: 24, borderRadius: 16, backgroundColor: colors.primaryFill, alignItems: "center", justifyContent: "center", marginTop: 6 },
    retryText: { fontSize: 15, fontWeight: "800", color: colors.onPrimary },
    links: { flexDirection: "row", justifyContent: "center", flexWrap: "wrap", columnGap: 6 },
    link: { minHeight: 44, paddingHorizontal: 10, justifyContent: "center" },
    linkText: { fontSize: 13, fontWeight: "700", color: colors.textSecondary },
    later: { height: 44, alignItems: "center", justifyContent: "center" },
    laterText: { fontSize: 15, fontWeight: "700", color: colors.textSecondary },
  });
