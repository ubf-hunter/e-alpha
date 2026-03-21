import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";
import { PressableScale } from "../common/PressableScale";

const topics = [
  { key: "courses", icon: "time-outline" as const, route: "/(tabs)/cours", bg: "#eef2ff" },
  { key: "exams", icon: "school-outline" as const, route: "/(tabs)/epreuves", bg: "#fef3c7" },
  { key: "ranking", icon: "podium-outline" as const, route: "/(tabs)/classement", bg: "#d1fae5" },
  { key: "centers", icon: "location-outline" as const, route: "/centres", bg: "#fce7f3" },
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
          <PressableScale
            key={topic.key}
            onPress={() => topic.route && router.push(topic.route as any)}
            scale={0.9}
          >
            <View style={{ alignItems: "center" }}>
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  borderWidth: 1.5,
                  borderColor: "#e5e7eb",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: topic.bg,
                }}
              >
                <Ionicons name={topic.icon} size={26} color={COLORS.navy} />
              </View>
              <Text
                style={{
                  fontSize: 12,
                  color: COLORS.gray600,
                  marginTop: 8,
                  fontWeight: "600",
                }}
              >
                {t(topic.key)}
              </Text>
            </View>
          </PressableScale>
        ))}
      </View>
    </View>
  );
}
