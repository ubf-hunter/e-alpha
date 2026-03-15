import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";

const topics = [
  { key: "courses", icon: "time-outline" as const, route: "/(tabs)/cours" },
  { key: "exams", icon: "school-outline" as const, route: "/(tabs)/epreuves" },
  {
    key: "ranking",
    icon: "podium-outline" as const,
    route: "/(tabs)/classement",
  },
  { key: "centers", icon: "camera-outline" as const, route: null },
];

export function ExploreTopics() {
  const { t } = useLanguage();

  return (
    <View style={{ marginTop: 24, paddingHorizontal: 20 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "700", color: COLORS.navy }}>
          {t("exploreTopics")}
        </Text>
        <TouchableOpacity>
          <Text style={{ fontSize: 14, color: COLORS.orange, fontWeight: "600" }}>
            {t("seeAll")}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
        {topics.map((topic) => (
          <TouchableOpacity
            key={topic.key}
            onPress={() => topic.route && router.push(topic.route as any)}
            style={{ alignItems: "center" }}
          >
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                borderWidth: 2,
                borderColor: "#e5e7eb",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: COLORS.white,
              }}
            >
              <Ionicons name={topic.icon} size={24} color={COLORS.navy} />
            </View>
            <Text
              style={{
                fontSize: 12,
                color: COLORS.gray600,
                marginTop: 8,
                fontWeight: "500",
              }}
            >
              {t(topic.key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
