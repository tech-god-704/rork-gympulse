import React from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { useTheme } from "@/providers/ThemeProvider";
import { gradient } from "@/constants/theme";
import { Brand, MarkPaths } from "@/constants/brand";

interface Props {
  /** "hero" is the signature surface; "ink" is the deeper variant for premium moments. */
  tone?: "hero" | "ink" | "gold";
  /** Draw the oversized brand mark, cropped by the right edge. */
  mark?: boolean;
  radius?: number;
}

const GLOWS = {
  hero: { a: Brand.volt, b: "#FFFFFF", aOpacity: 0.2, bOpacity: 0.08 },
  ink: { a: Brand.volt, b: "#FFFFFF", aOpacity: 0.16, bOpacity: 0.06 },
  gold: { a: "#FDE68A", b: "#F97316", aOpacity: 0.7, bOpacity: 0.4 },
};

/**
 * Background for hero surfaces: a deep diagonal gradient with two soft light
 * blooms, so large colored areas read as lit rather than flat.
 */
export default function HeroBackdrop({ tone = "hero", mark = false, radius = 0 }: Props) {
  const { colors } = useTheme();
  const glow = GLOWS[tone];
  const name = tone === "gold" ? "pr" : tone;
  return (
    <View style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: "hidden" }]} pointerEvents="none">
      <LinearGradient colors={gradient(name, colors)} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <Svg width="100%" height="100%" viewBox="0 0 400 400" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id={`hb-a-${tone}`} cx="340" cy="360" r="260" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={glow.a} stopOpacity={glow.aOpacity} />
            <Stop offset="1" stopColor={glow.a} stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id={`hb-b-${tone}`} cx="60" cy="-20" r="240" gradientUnits="userSpaceOnUse">
            <Stop offset="0" stopColor={glow.b} stopOpacity={glow.bOpacity} />
            <Stop offset="1" stopColor={glow.b} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="400" height="400" fill={`url(#hb-a-${tone})`} />
        <Rect x="0" y="0" width="400" height="400" fill={`url(#hb-b-${tone})`} />
      </Svg>
      {mark && (
        <Svg width={230} height={230} viewBox="0 0 100 100" style={styles.mark}>
          <Path d={MarkPaths.handle} fill="none" stroke="#fff" strokeOpacity={0.07} strokeWidth={MarkPaths.handleWidth} strokeLinecap="round" strokeLinejoin="round" />
          <Path d={`${MarkPaths.bell} ${MarkPaths.keyhole}`} fill="#fff" fillOpacity={0.05} fillRule="evenodd" />
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { position: "absolute", top: 34, right: -76 },
});
