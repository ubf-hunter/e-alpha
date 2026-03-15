import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useUser } from "../../src/contexts/UserContext";
import { useLanguage } from "../../src/contexts/LanguageContext";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { displayName, totalPoints, currentStreak, level } = useUser();
  const { t } = useLanguage();

  const menuItems = [
    { icon: "settings-outline" as const, label: "Paramètres" },
    { icon: "help-circle-outline" as const, label: "Aide" },
    { icon: "information-circle-outline" as const, label: "À propos" },
    { icon: "share-outline" as const, label: "Partager l'app" },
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
          <TouchableOpacity
            key={item.label}
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 12,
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
              style={{ flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.navy }}
            >
              {item.label}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
