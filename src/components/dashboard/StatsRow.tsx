import React from "react";
import { View } from "react-native";
import { StatCard } from "../common/StatCard";
import { COLORS } from "../../constants/theme";
import { useUser } from "../../contexts/UserContext";
import { useLanguage } from "../../contexts/LanguageContext";

export function StatsRow() {
  const { currentStreak, totalPoints } = useUser();
  const { t } = useLanguage();

  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 16,
        marginTop: 12,
      }}
    >
      <StatCard
        icon="flame"
        value={String(currentStreak)}
        label={t("days")}
      />
      <StatCard
        icon="star"
        value={totalPoints >= 1000 ? `${(totalPoints / 1000).toFixed(1)}k` : String(totalPoints)}
        label={t("points")}
      />
      <StatCard
        icon="trophy"
        value="120€"
        label=""
        suffix="+2"
      />
    </View>
  );
}
