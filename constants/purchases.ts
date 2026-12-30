import { Platform } from "react-native";

/**
 * RevenueCat public SDK keys. These are meant to ship inside the app; the secret
 * keys that can change purchases live only in the RevenueCat dashboard.
 *
 * The Test Store key fakes every purchase, so it is only ever used in development.
 */
const APP_STORE_KEY = "appl_LtLVfaEkyeXqnTfygJYminmaVVO";
const TEST_STORE_KEY = "test_XzvbnxhTQLKvPrAFbtqPDSegwwx";
/** Add the Play Store key here once the Android app exists in RevenueCat. */
const PLAY_STORE_KEY: string | null = null;

/** Null means nothing can be bought on this platform, so nothing is locked either. */
export function purchasesApiKey(): string | null {
  if (__DEV__) return TEST_STORE_KEY;
  if (Platform.OS === "ios") return APP_STORE_KEY;
  if (Platform.OS === "android") return PLAY_STORE_KEY;
  return null;
}

/** Apple's standard licence agreement, which applies unless a custom one is set in App Store Connect. */
export const TERMS_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
