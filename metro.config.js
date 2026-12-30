const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Rork's wrapper powers its live preview, but it also injects Rork's own usage
// tracking around the app. Released builds go without it, which is what
// app/privacy.tsx promises. Don't apply it to production.
const isRelease = process.env.NODE_ENV === "production";

module.exports = isRelease ? config : require("@rork-ai/toolkit-sdk/metro").withRorkMetro(config);
