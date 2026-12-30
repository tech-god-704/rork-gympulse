import React from "react";
import { StyleSheet, View } from "react-native";
import { Lock } from "lucide-react-native";
import { Text } from "@/components/ui/Text";
import { useTheme } from "@/providers/ThemeProvider";

/** Marks something that needs Pro. */
export default function ProTag() {
  const { colors } = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: colors.primaryTint }]} accessible accessibilityLabel="Needs Pro">
      <Lock size={11} color={colors.primaryText} strokeWidth={2.8} />
      <Text style={[styles.text, { color: colors.primaryText }]}>PRO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { flexDirection: "row", alignItems: "center", gap: 4, height: 26, paddingHorizontal: 9, borderRadius: 13 },
  text: { fontSize: 11, fontWeight: "800", letterSpacing: 0.8 },
});
