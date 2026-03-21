import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useUser } from "../../src/contexts/UserContext";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { PressableScale } from "../../src/components/common/PressableScale";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { displayName, totalPoints, currentStreak, level } = useUser();
  const { t } = useLanguage();

  const menuItems = [
    { icon: "settings-outline" as const, label: t("settings"), route: "/settings" },
    { icon: "time-outline" as const, label: t("correctionHistory"), route: "/history" },
    { icon: "help-circle-outline" as const, label: t("help"), route: null },
    { icon: "information-circle-outline" as const, label: t("about"), route: null },
    { icon: "share-outline" as const, label: t("shareApp"), route: null },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      <View
        style={{
          paddingTop: insets.top + 10,
          paddingHorizontal: 20,
          paddingBottom: 30,
          backgroundColor: COLORS.navy,
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: COLORS.orange,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 32, fontWeight: "800", color: COLORS.white }}>
            {(displayName || "A").charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={{ fontSize: 22, fontWeight: "700", color: COLORS.white }}>
          {displayName || "Alpha User"}
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.gray400, marginTop: 4 }}>
          {level}
        </Text>

        <View style={{ flexDirection: "row", marginTop: 20, gap: 30 }}>
          <View style={{ alignItems: "center" }}>
            <Text
              style={{ fontSize: 20, fontWeight: "700", color: COLORS.white }}
            >
              {totalPoints}
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.gray400 }}>
              {t("points")}
            </Text>
          </View>
          <View style={{ alignItems: "center" }}>
            <Text
              style={{ fontSize: 20, fontWeight: "700", color: COLORS.white }}
            >
              {currentStreak}
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.gray400 }}>
              {t("days")}
            </Text>
          </View>
        </View>
      </View>

      <View style={{ padding: 20, gap: 8 }}>
        {menuItems.map((item) => (
          <PressableScale
            key={item.label}
            onPress={() => item.route && router.push(item.route as any)}
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 14,
              padding: 16,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons
              name={item.icon}
              size={22}
              color={COLORS.navy}
              style={{ marginRight: 14 }}
            />
            <Text
              style={{ flex: 1, fontSize: 15, fontWeight: "600", color: COLORS.navy }}
            >
              {item.label}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </PressableScale>
        ))}
      </View>
    </View>
  );
}
