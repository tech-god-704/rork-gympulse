/**
 * The lockd.coach identity in one place: name, voice and the two brand colors.
 *
 * Volt is loud on purpose, so it marks the one thing to act on (or the thing you
 * just locked in) and nothing else. It never carries text on a light background;
 * use `colors.onPrimary` / `colors.primaryFill`, which swap with the theme.
 */
export const Brand = {
  /** Full name, always lowercase. */
  name: "lockd.coach",
  /** The two halves of the wordmark. */
  word: "lockd",
  suffix: ".coach",
  tagline: "Get locked in.",
  volt: "#D6FF3F",
  ink: "#0B0D12",
} as const;

/**
 * The mark: a kettlebell that is also a padlock. The handle is the shackle, the
 * bell is the body, and the keyhole sits where the weight would be stamped.
 * Drawn on a 100 x 100 grid; the app icon is rendered from the same paths by
 * scripts/render-brand-assets.js.
 */
export const MarkPaths = {
  handle: "M33 47 L30.5 27 Q29 14 42 14 H58 Q71 14 69.5 27 L67 47",
  handleWidth: 10.5,
  bell: "M50 38 C70.5 38 82 50.5 82 65 C82 75 76.5 82.5 70.5 87 Q68.5 88.5 66 88.5 H34 Q31.5 88.5 29.5 87 C23.5 82.5 18 75 18 65 C18 50.5 29.5 38 50 38 Z",
  keyhole: "M50 52.5 A7.6 7.6 0 0 1 54.4 66.3 L57 76 H43 L45.6 66.3 A7.6 7.6 0 0 1 50 52.5 Z",
} as const;
