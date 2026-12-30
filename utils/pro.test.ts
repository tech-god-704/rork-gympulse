/** Run with:  bun run test */
import { canAddRoutines, canWatchDemo, entitlementFrom, FREE_ROUTINE_LIMIT, FREE_SPLITS, isSplitLocked, planFromProduct, trialDays, yearlySaving } from "@/utils/pro";
import { WORKOUT_SPLITS } from "@/mocks/exercises";

let pass = 0;
let fail = 0;
const check = (name: string, ok: boolean, detail?: unknown) => {
  if (ok) pass++;
  else { fail++; console.log(`  FAIL ${name}`, detail ?? ""); }
};

// ── What's locked ──
const ids = new Set(WORKOUT_SPLITS.map((s) => s.id));
check("every free split exists", FREE_SPLITS.every((id) => ids.has(id)), FREE_SPLITS);
check("some splits are Pro", WORKOUT_SPLITS.some((s) => isSplitLocked(s.id, true)));
check("nothing is locked for Pro", WORKOUT_SPLITS.every((s) => !isSplitLocked(s.id, false)));
check("a free split fits the free routine limit", FREE_SPLITS.every((id) => canAddRoutines(0, WORKOUT_SPLITS.find((s) => s.id === id)!.routines.length, true)));
check("free limit is inclusive", canAddRoutines(FREE_ROUTINE_LIMIT - 1, 1, true) && !canAddRoutines(FREE_ROUTINE_LIMIT, 1, true));
check("Pro has no limit", canAddRoutines(500, 50, false));
check("own demos are free", canWatchDemo("plank", new Set(["plank"]), true));
check("other demos are Pro", !canWatchDemo("plank", new Set(["push_up"]), true) && canWatchDemo("plank", new Set(), false));

// ── Entitlement ──
const sub = { productIdentifier: "gympulse_pro_yearly", originalPurchaseDate: "2027-01-01T00:00:00Z", expirationDate: "2028-01-01T00:00:00Z", willRenew: true };
check("active subscription is Pro", entitlementFrom({ pro: sub }, "pro").isPremium && entitlementFrom({ pro: sub }, "pro").plan === "yearly");
check("no entitlement is not Pro", !entitlementFrom({}, "pro").isPremium && entitlementFrom({}, "pro").plan === null);
check("another entitlement doesn't unlock Pro", !entitlementFrom({ other: sub }, "pro").isPremium);
check("lifetime never expires", entitlementFrom({ pro: { ...sub, productIdentifier: "gympulse_pro_lifetime", expirationDate: null, willRenew: false } }, "pro").expiresAt === null);
check("an unknown product still unlocks", entitlementFrom({ pro: { ...sub, productIdentifier: "promo_x" } }, "pro").isPremium);
check("plan names", planFromProduct("gympulse_pro_monthly") === "monthly" && planFromProduct("x_annual") === "yearly" && planFromProduct("x_lifetime") === "lifetime" && planFromProduct("x") === null);

check("another app's Pro doesn't count", !entitlementFrom({ pro: sub }, "lockd_pro").isPremium && entitlementFrom({ lockd_pro: sub }, "lockd_pro").isPremium);

// ── Pricing claims ──
check("one free week is 7 days", trialDays({ price: 0, cycles: 1, periodUnit: "WEEK", periodNumberOfUnits: 1 }) === 7);
check("a paid intro is not a trial", trialDays({ price: 0.99, cycles: 1, periodUnit: "MONTH", periodNumberOfUnits: 1 }) === 0);
check("no intro is not a trial", trialDays(null) === 0);
check("saving at launch prices", yearlySaving(9.99, 49.99) === 58, yearlySaving(9.99, 49.99));
check("no saving is never claimed", yearlySaving(4, 60) === 0 && yearlySaving(undefined, 50) === 0 && yearlySaving(0, 50) === 0);

console.log(`pro: ${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
