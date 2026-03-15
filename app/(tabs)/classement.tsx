import React from "react";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useUser } from "../../src/contexts/UserContext";

export default function RankingScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { displayName } = useUser();

  // Mock leaderboard data
  const leaderboard = [
    { rank: 1, name: "Sarah M.", points: 5200, medal: "🥇" },
    { rank: 2, name: "Jean P.", points: 4800, medal: "🥈" },
    { rank: 3, name: "Marie K.", points: 4500, medal: "🥉" },
    { rank: 4, name: displayName || "Vous", points: 2500, medal: "" },
    { rank: 5, name: "Paul D.", points: 2300, medal: "" },
    { rank: 6, name: "Claire B.", points: 2100, medal: "" },
    { rank: 7, name: "Lucas R.", points: 1900, medal: "" },
    { rank: 8, name: "Emma T.", points: 1700, medal: "" },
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
          {t("ranking")}
        </Text>
      </View>

      <ScrollView style={{ padding: 20 }}>
        {leaderboard.map((user) => (
          <View
            key={user.rank}
            style={{
              backgroundColor:
                user.rank === 4 ? COLORS.orange50 : COLORS.white,
              borderRadius: 12,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
              borderWidth: user.rank === 4 ? 2 : 0,
              borderColor: user.rank === 4 ? COLORS.orange : "transparent",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: COLORS.navy,
                width: 30,
              }}
            >
              {user.medal || `#${user.rank}`}
            </Text>
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: COLORS.navy + "15",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 12,
              }}
            >
              <Ionicons name="person" size={18} color={COLORS.navy} />
            </View>
            <Text
              style={{
                flex: 1,
                fontSize: 15,
                fontWeight: user.rank === 4 ? "700" : "500",
                color: COLORS.navy,
              }}
            >
              {user.name}
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: COLORS.orange,
              }}
            >
              {user.points} pts
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
