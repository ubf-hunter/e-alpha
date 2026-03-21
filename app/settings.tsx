import React, { useState } from "react";
import { View, Text, ScrollView, Switch, Alert } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useLanguage } from "../src/contexts/LanguageContext";
import { PressableScale } from "../src/components/common/PressableScale";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { t, language, setLanguage } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleResetProgress = () => {
    Alert.alert(
      t("resetProgress"),
      "Êtes-vous sûr ? Cette action est irréversible.",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Réinitialiser", style: "destructive", onPress: () => {} },
      ]
    );
  };

  const handleDeleteData = () => {
    Alert.alert(
      t("deleteData"),
      "Toutes vos données seront supprimées définitivement.",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: () => {} },
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
          <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white, marginLeft: 12 }}>
            {t("settings")}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {/* Language section */}
        <Text style={{ fontSize: 13, fontWeight: "600", color: COLORS.gray500, marginBottom: 8, marginLeft: 4, textTransform: "uppercase", letterSpacing: 1 }}>
          {t("language")}
        </Text>
        <View style={{ backgroundColor: COLORS.white, borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
          <PressableScale
            onPress={() => setLanguage("fr")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 16,
              borderBottomWidth: 1,
              borderBottomColor: "#f3f4f6",
            }}
          >
            <Text style={{ fontSize: 20, marginRight: 12 }}>🇫🇷</Text>
            <Text style={{ flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.navy }}>Français</Text>
            {language === "fr" && <Ionicons name="checkmark-circle" size={22} color={COLORS.orange} />}
          </PressableScale>
          <PressableScale
            onPress={() => setLanguage("en")}
            style={{ flexDirection: "row", alignItems: "center", padding: 16 }}
          >
            <Text style={{ fontSize: 20, marginRight: 12 }}>🇬🇧</Text>
            <Text style={{ flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.navy }}>English</Text>
            {language === "en" && <Ionicons name="checkmark-circle" size={22} color={COLORS.orange} />}
          </PressableScale>
        </View>

        {/* Notifications */}
        <Text style={{ fontSize: 13, fontWeight: "600", color: COLORS.gray500, marginBottom: 8, marginLeft: 4, textTransform: "uppercase", letterSpacing: 1 }}>
          {t("notifications")}
        </Text>
        <View style={{ backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 24, flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="notifications-outline" size={22} color={COLORS.navy} style={{ marginRight: 14 }} />
          <Text style={{ flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.navy }}>
            {t("notificationsEnabled")}
          </Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: "#d1d5db", true: COLORS.orange + "50" }}
            thumbColor={notificationsEnabled ? COLORS.orange : "#f4f3f4"}
          />
        </View>

        {/* Danger zone */}
        <Text style={{ fontSize: 13, fontWeight: "600", color: "#ef4444", marginBottom: 8, marginLeft: 4, textTransform: "uppercase", letterSpacing: 1 }}>
          Zone danger
        </Text>
        <View style={{ backgroundColor: COLORS.white, borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
          <PressableScale
            onPress={handleResetProgress}
            style={{
              flexDirection: "row",
              alignItems: "center",
              padding: 16,
              borderBottomWidth: 1,
              borderBottomColor: "#f3f4f6",
            }}
          >
            <Ionicons name="refresh-outline" size={22} color="#f59e0b" style={{ marginRight: 14 }} />
            <Text style={{ flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.navy }}>{t("resetProgress")}</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </PressableScale>
          <PressableScale
            onPress={handleDeleteData}
            style={{ flexDirection: "row", alignItems: "center", padding: 16 }}
          >
            <Ionicons name="trash-outline" size={22} color="#ef4444" style={{ marginRight: 14 }} />
            <Text style={{ flex: 1, fontSize: 15, fontWeight: "500", color: "#ef4444" }}>{t("deleteData")}</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </PressableScale>
        </View>

        {/* App version */}
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Text style={{ fontSize: 13, color: COLORS.gray400 }}>Alpha v1.0.0</Text>
          <Text style={{ fontSize: 12, color: COLORS.gray400, marginTop: 4 }}>Made with ❤️ for ENSP</Text>
        </View>
      </ScrollView>
    </View>
  );
}
