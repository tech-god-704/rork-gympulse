import React, { useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { X } from "lucide-react-native";
import { Text } from "@/components/ui/Text";
import PressableScale from "@/components/ui/PressableScale";
import { useTheme } from "@/providers/ThemeProvider";
import { type ColorScheme } from "@/constants/colors";
import { Brand } from "@/constants/brand";

/**
 * Describes what the app does today. If you add accounts, analytics, ads or
 * cloud backup, this page and the App Store privacy answers must change too.
 */
const SECTIONS: { title: string; body: string }[] = [
  {
    title: "Your training stays on your phone",
    body: "Your name, goals, routines, workouts and records are saved only on this device. We don't have accounts and we never receive any of it. Deleting the app deletes it, so use Export data in your profile if you want a copy.",
  },
  {
    title: "Purchases",
    body: "Apple or Google takes the payment. We never see your card. We use RevenueCat to check whether you have Pro. It receives your purchase history for this app, a random ID that doesn't name you, and basic device details such as your country and app version.",
  },
  {
    title: "Going online",
    body: "The app downloads exercise videos, coaching text and app updates. Like any website, the servers that send them can see your IP address. We don't use it to track you.",
  },
  {
    title: "What we don't do",
    body: "No ads, no analytics, no tracking across other apps, and we don't sell anything about you.",
  },
  {
    title: "Notifications",
    body: "Reminders are scheduled on your phone and never pass through us. You can turn them off in your profile at any time.",
  },
];

export default function PrivacyScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 76, paddingBottom: insets.bottom + 40 }]} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Privacy</Text>
        {SECTIONS.map(({ title, body }) => (
          <View key={title} style={styles.section}>
            <Text style={styles.heading}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
          </View>
        ))}
        <Text style={styles.foot}>
          {Brand.name} is made by Quntm Technology Group LLC. For questions, use the support link on our App Store page. Last updated December 30, 2026.
        </Text>
      </ScrollView>
      <PressableScale onPress={() => router.back()} style={[styles.close, { top: insets.top + 16 }]} accessibilityRole="button" accessibilityLabel="Close privacy">
        <X size={20} color={colors.text} strokeWidth={2.6} />
      </PressableScale>
    </View>
  );
}

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scroll: { paddingHorizontal: 24, gap: 22 },
    title: { fontSize: 34, fontWeight: "800", letterSpacing: -1.2, lineHeight: 40, color: colors.text },
    section: { gap: 6 },
    heading: { fontSize: 17, fontWeight: "800", letterSpacing: -0.3, color: colors.text },
    body: { fontSize: 15, fontWeight: "500", lineHeight: 23, color: colors.textSecondary },
    foot: { fontSize: 13, fontWeight: "500", lineHeight: 19, color: colors.textTertiary },
    close: { position: "absolute", left: 18, width: 44, height: 44, borderRadius: 22, backgroundColor: colors.fillStrong, alignItems: "center", justifyContent: "center" },
  });
