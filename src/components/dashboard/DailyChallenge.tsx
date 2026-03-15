import React from "react";
import { View, Text } from "react-native";
import { ProgressBar } from "../common/ProgressBar";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";

export function DailyChallenge() {
  const { t } = useLanguage();

  // Mock data for MVP
  const challenge = {
    description: "Complete 3 exercices de physique",
    pointsReward: 50,
    currentCount: 2,
    targetCount: 3,
  };

  const progress = (challenge.currentCount / challenge.targetCount) * 100;

  return (
    <View style={{ marginHorizontal: 20, marginTop: 24 }}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: COLORS.navy,
          marginBottom: 12,
        }}
      >
        {t("dailyChallenge")}
      </Text>

      <View
        style={{
          backgroundColor: COLORS.orange,
          borderRadius: 16,
          padding: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: COLORS.white,
              fontStyle: "italic",
              flex: 1,
            }}
          >
            {challenge.description}
          </Text>
          <View
            style={{
              backgroundColor: "rgba(255,255,255,0.2)",
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 4,
              marginLeft: 8,
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: "700", color: COLORS.white }}>
              +{challenge.pointsReward} pts
            </Text>
          </View>
        </View>

        <Text
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.8)",
            marginTop: 8,
          }}
        >
          {challenge.currentCount}/{challenge.targetCount} {t("achieved")}
        </Text>

        <View style={{ marginTop: 8 }}>
          <ProgressBar
            progress={progress}
            height={6}
            color={COLORS.white}
            backgroundColor="rgba(255,255,255,0.3)"
          />
        </View>
      </View>
    </View>
  );
}
