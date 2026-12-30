# Payments

Pro is sold through RevenueCat. The live app is **lockd.coach** in the shared
"quntm tech" project (entitlement `lockd_pro`, offering `lockd_pro`), which already
holds our Apple keys. That project's "current" offering belongs to another app, so
the code always asks for `lockd_pro` by name. Development builds use the Test Store
in the older "GymPulse" project instead.

The app shows whatever prices, trials and currencies the store returns, so changing
a price never needs an app update.

| Plan | Product ID (never rename) | Price | Trial |
|---|---|---|---|
| Annual | `gympulse_pro_yearly` | $49.99 / year | 7 days |
| Monthly | `gympulse_pro_monthly` | $9.99 / month | 7 days |
| Lifetime | `gympulse_pro_lifetime` | $99.99 once | none |

## What's left before real money can move

The Apple keys, agreements, bank and tax details are already in place.

1. Create the three products in App Store Connect. They are drafted as a RevenueCat
   product plan and need the owner's go-ahead to apply.
2. Build 1.1.0 and test with a sandbox Apple account on TestFlight. TestFlight never charges.
3. Put the privacy policy on the web (the text in `app/privacy.tsx` can be reused) and add
   the link in App Store Connect.
4. Submit the products together with the app version. Apple reviews the first ones with a build.

## Testing without Apple

Development builds use RevenueCat's Test Store, where you choose whether each purchase
succeeds or fails. `npx expo export -p web --dev` runs the same flow in a browser. The Test
Store key is stripped from release builds.

## Android

There is no Play Store app in RevenueCat yet, so Android sells nothing and locks nothing.
Add the app there, then put its public key in `constants/purchases.ts`.
