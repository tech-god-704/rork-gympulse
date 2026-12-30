# Payments

Pro is sold through RevenueCat (project "GymPulse", entitlement `pro`, offering
`default`). The app shows whatever prices, trials and currencies the store returns,
so changing a price never needs an app update.

| Plan | Product ID (never rename) | Price | Trial |
|---|---|---|---|
| Annual | `gympulse_pro_yearly` | $49.99 / year | 7 days |
| Monthly | `gympulse_pro_monthly` | $9.99 / month | 7 days |
| Lifetime | `gympulse_pro_lifetime` | $99.99 once | none |

## What's left before real money can move

1. App Store Connect, **Business**: accept the Paid Apps agreement and add bank and tax details.
2. App Store Connect, **Users and Access > Integrations**: create an **In-App Purchase** key
   and an **App Store Connect API** key (App Manager role). Each downloads a `.p8` file once.
3. RevenueCat, **GymPulse (App Store)** app settings: upload both files with their key IDs and
   the issuer ID. Never paste them into chat, code or this repo.
4. Create the three products above in App Store Connect with the same IDs, prices and trials.
   With the API key in place this can be done from RevenueCat.
5. Build 1.1.0 and test with a sandbox Apple account on TestFlight. TestFlight never charges.
6. Submit the products together with the app version. Apple reviews the first ones with a build.

App Store Connect also needs a public privacy policy web page; the text in
`app/privacy.tsx` can be reused.

## Testing without Apple

Development builds use RevenueCat's Test Store, where you choose whether each purchase
succeeds or fails. `npx expo export -p web --dev` runs the same flow in a browser. The Test
Store key is stripped from release builds.

## Android

There is no Play Store app in RevenueCat yet, so Android sells nothing and locks nothing.
Add the app there, then put its public key in `constants/purchases.ts`.
