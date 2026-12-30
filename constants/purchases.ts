import { Platform } from "react-native";

interface StoreConfig {
  /**
   * RevenueCat public SDK key. These are meant to ship inside the app; the secret
   * keys that can change purchases live only in the RevenueCat dashboard.
   */
  apiKey: string;
  /**
   * Always looked up by name. The live app shares a RevenueCat project with our
   * other apps, so the project's "current" offering belongs to a different app.
   */
  offering: string;
  entitlement: string;
}

/** "quntm tech" project, app "lockd.coach". */
const APP_STORE: StoreConfig = { apiKey: "appl_VrFrDkvPJKYyEywonwNgtJfCJev", offering: "lockd_pro", entitlement: "lockd_pro" };
/** "GymPulse" project. The Test Store fakes every purchase, so it is only used in development. */
const TEST_STORE: StoreConfig = { apiKey: "test_XzvbnxhTQLKvPrAFbtqPDSegwwx", offering: "default", entitlement: "pro" };
/** Fill this in once the Android app exists in RevenueCat. */
const PLAY_STORE: StoreConfig | null = null;

/** Null means nothing can be bought on this platform, so nothing is locked either. */
export function storeConfig(): StoreConfig | null {
  if (__DEV__) return TEST_STORE;
  if (Platform.OS === "ios") return APP_STORE;
  if (Platform.OS === "android") return PLAY_STORE;
  return null;
}

/** Apple's standard licence agreement, which applies unless a custom one is set in App Store Connect. */
export const TERMS_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
