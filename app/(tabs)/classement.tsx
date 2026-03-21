import React, { useState, useEffect, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useUser } from "../../src/contexts/UserContext";
import { fetchLeaderboard, LeaderboardEntry } from "../../src/services/userService";

export default function RankingScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId, displayName, totalPoints } = useUser();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLeaderboard = useCallback(async () => {
    try {
      const data = await fetchLeaderboard();
      setLeaderboard(data);
    } catch (err) {
      console.error("Failed to load leaderboard:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadLeaderboard();
    }, [loadLeaderboard])
  );

  const getMedal = (rank: number) => {
    if (rank === 1) return "\u{1F947}";
    if (rank === 2) return "\u{1F948}";
    if (rank === 3) return "\u{1F949}";
    return "";
  };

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

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={COLORS.orange} />
        </View>
      ) : (
        <ScrollView style={{ padding: 20 }}>
          {leaderboard.map((user) => {
            const isMe = user.device_id === deviceId;
            const medal = getMedal(Number(user.rank));
            return (
              <View
                key={user.device_id}
                style={{
                  backgroundColor: isMe ? COLORS.orange50 : COLORS.white,
                  borderRadius: 12,
                  padding: 14,
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 8,
                  borderWidth: isMe ? 2 : 0,
                  borderColor: isMe ? COLORS.orange : "transparent",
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
                  {medal || `#${user.rank}`}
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
                    fontWeight: isMe ? "700" : "500",
                    color: COLORS.navy,
                  }}
                >
                  {isMe ? (displayName || "Vous") : user.display_name}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: COLORS.orange,
                  }}
                >
                  {user.total_points} pts
                </Text>
              </View>
            );
          })}

          {leaderboard.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <Ionicons name="podium-outline" size={48} color={COLORS.gray400} />
              <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 12 }}>
                Aucun classement disponible
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
