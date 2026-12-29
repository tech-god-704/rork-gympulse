import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Text } from "@/components/ui/Text";
import { Brand, MarkPaths } from "@/constants/brand";
import { useTheme } from "@/providers/ThemeProvider";

interface MarkProps {
  size?: number;
  color: string;
  /** Color showing through the keyhole. Should match what's behind the mark. */
  hole: string;
}

/** The kettlebell-padlock on its own. */
export function BrandMark({ size = 40, color, hole }: MarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d={MarkPaths.handle} fill="none" stroke={color} strokeWidth={MarkPaths.handleWidth} strokeLinecap="round" strokeLinejoin="round" />
      <Path d={MarkPaths.bell} fill={color} />
      <Path d={MarkPaths.keyhole} fill={hole} />
    </Svg>
  );
}

interface Props {
  size?: number;
  /** Set on ink surfaces, which look the same in both themes. */
  onInk?: boolean;
}

/** "lockd.coach" set as the logo. */
export default function Wordmark({ size = 38, onInk = false }: Props) {
  const { colors } = useTheme();
  const light = onInk || colors.scheme === "dark";
  const type = { fontSize: size, lineHeight: Math.round(size * 1.16), letterSpacing: -size * 0.045 };
  return (
    <View style={styles.row} accessible accessibilityRole="header" accessibilityLabel={Brand.name}>
      <Text style={[styles.text, type, { color: light ? "#fff" : colors.text }]} numberOfLines={1} adjustsFontSizeToFit>
        {Brand.word}
        <Text style={[styles.text, type, { color: light ? Brand.volt : colors.textTertiary }]}>{Brand.suffix}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexShrink: 1 },
  text: { fontWeight: "800" },
});
