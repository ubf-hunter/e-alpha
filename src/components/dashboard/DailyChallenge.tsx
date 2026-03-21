import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { ProgressBar } from "../common/ProgressBar";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";
import { useUser } from "../../contexts/UserContext";
import { fetchDailyChallenge, DailyChallengeData } from "../../services/appService";

export function DailyChallenge() {
  const { t, language } = useLanguage();
  const { deviceId } = useUser();
  const [challenge, setChallenge] = useState<DailyChallengeData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (deviceId) {
      fetchDailyChallenge(deviceId)
        .then(setChallenge)
        .catch(() => setChallenge(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [deviceId]);

  // Don't render anything if no challenge or still loading
  if (loading || !challenge) return null;

  const progress = challenge.targetCount > 0
    ? (challenge.currentCount / challenge.targetCount) * 100
    : 0;

  const description = language === "fr"
    ? challenge.descriptionFr
    : challenge.descriptionEn;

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
          backgroundColor: challenge.completed ? "#22c55e" : COLORS.orange,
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
            {description}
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
              +{challenge.rewardPoints} pts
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
