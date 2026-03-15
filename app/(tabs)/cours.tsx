import React from "react";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";

export default function CoursesScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();

  const subjects = [
    { name: "Mathématiques", icon: "calculator" as const, chapters: 15, color: "#3b82f6" },
    { name: "Physique", icon: "flash" as const, chapters: 12, color: "#ef4444" },
    { name: "Chimie", icon: "flask" as const, chapters: 10, color: "#22c55e" },
    { name: "Biologie", icon: "leaf" as const, chapters: 14, color: "#8b5cf6" },
    { name: "Français", icon: "book" as const, chapters: 8, color: "#f59e0b" },
    { name: "Anglais", icon: "globe" as const, chapters: 8, color: "#06b6d4" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      <View
        style={{
          paddingTop: insets.top + 10,
          paddingHorizontal: 20,
          paddingBottom: 20,
          backgroundColor: COLORS.navy,
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white }}>
          {t("courses")}
        </Text>
      </View>

      <View style={{ padding: 20, gap: 12 }}>
        {subjects.map((subject) => (
          <View
            key={subject.name}
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 16,
              padding: 16,
              flexDirection: "row",
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: subject.color + "20",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 14,
              }}
            >
              <Ionicons name={subject.icon} size={24} color={subject.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 16, fontWeight: "600", color: COLORS.navy }}
              >
                {subject.name}
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.gray500, marginTop: 2 }}>
                {subject.chapters} chapitres
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
          </View>
        ))}
      </View>
    </View>
  );
}
