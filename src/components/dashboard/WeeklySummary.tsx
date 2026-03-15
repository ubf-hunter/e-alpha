import React from "react";
import { View, Text } from "react-native";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";

export function WeeklySummary() {
  const { t } = useLanguage();

  const days = ["L", "M", "M", "J", "V", "S", "D"];
  const activity = [3, 5, 2, 4, 1, 0, 0]; // Mock hours of study

  const maxActivity = Math.max(...activity, 1);

  return (
    <View style={{ marginHorizontal: 20, marginTop: 24, marginBottom: 20 }}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: COLORS.navy,
          marginBottom: 16,
        }}
      >
        {t("yourWeek")}
      </Text>

      <View
        style={{
          backgroundColor: COLORS.white,
          borderRadius: 16,
          padding: 16,
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "flex-end",
          height: 120,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 6,
          elevation: 2,
        }}
      >
        {days.map((day, index) => (
          <View key={index} style={{ alignItems: "center" }}>
            <View
              style={{
                width: 24,
                height: Math.max(8, (activity[index] / maxActivity) * 60),
                backgroundColor:
                  activity[index] > 0 ? COLORS.orange : "#e5e7eb",
                borderRadius: 4,
                marginBottom: 8,
              }}
            />
            <Text style={{ fontSize: 12, color: COLORS.gray500, fontWeight: "500" }}>
              {day}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
