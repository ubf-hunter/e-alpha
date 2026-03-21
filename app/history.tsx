import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useLanguage } from "../src/contexts/LanguageContext";
import { useUser } from "../src/contexts/UserContext";
import { PressableScale } from "../src/components/common/PressableScale";
import { fetchCorrectionHistory } from "../src/services/appService";

function getScoreColor(score: number): string {
  if (score >= 16) return "#22c55e";
  if (score >= 12) return "#3b82f6";
  if (score >= 10) return "#f59e0b";
  return "#ef4444";
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId } = useUser();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    try {
      const data = await fetchCorrectionHistory(deviceId);
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history:", err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory])
  );

  const averageScore =
    history.length > 0
      ? history.reduce((sum, c) => sum + Number(c.score_obtained), 0) / history.length
      : 0;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
          <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white, marginLeft: 12 }}>
            {t("correctionHistory")}
          </Text>
        </View>

        {/* Stats summary */}
        <View style={{ flexDirection: "row", gap: 12 }}>
          <View style={{ flex: 1, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 14, alignItems: "center" }}>
            <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white }}>{history.length}</Text>
            <Text style={{ fontSize: 12, color: COLORS.gray400, marginTop: 2 }}>Corrections</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 14, alignItems: "center" }}>
            <Text style={{ fontSize: 24, fontWeight: "800", color: getScoreColor(averageScore) }}>{averageScore.toFixed(1)}</Text>
            <Text style={{ fontSize: 12, color: COLORS.gray400, marginTop: 2 }}>Moyenne /20</Text>
          </View>
        </View>
      </LinearGradient>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={COLORS.orange} />
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          {history.map((correction) => {
            const scoreNum = Number(correction.score_obtained);
            return (
              <PressableScale key={correction.id} onPress={() => {}}>
                <View
                  style={{
                    backgroundColor: COLORS.white,
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 10,
                    flexDirection: "row",
                    alignItems: "center",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.04,
                    shadowRadius: 4,
                    elevation: 1,
                  }}
                >
                  <View
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      backgroundColor: getScoreColor(scoreNum) + "15",
                      justifyContent: "center",
                      alignItems: "center",
                      marginRight: 14,
                    }}
                  >
                    <Text style={{ fontSize: 18, fontWeight: "800", color: getScoreColor(scoreNum) }}>
                      {scoreNum}
                    </Text>
                    <Text style={{ fontSize: 9, fontWeight: "600", color: getScoreColor(scoreNum) }}>/{correction.score_total}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: "700", color: COLORS.navy }}>{correction.exam_title}</Text>
                    <Text style={{ fontSize: 12, color: COLORS.gray500, marginTop: 3 }}>{correction.appreciation}</Text>
                    <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 2 }}>{formatDate(correction.created_at)}</Text>
                  </View>
                  <View style={{ alignItems: "center" }}>
                    <Ionicons name="checkmark-circle" size={22} color="#22c55e" />
                    <Text style={{ fontSize: 10, color: COLORS.gray400, marginTop: 2 }}>Corrige</Text>
                  </View>
                </View>
              </PressableScale>
            );
          })}

          {history.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <Ionicons name="document-text-outline" size={48} color={COLORS.gray400} />
              <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 12 }}>
                Aucune correction pour le moment
              </Text>
            </View>
          )}

          {/* New correction button */}
          <PressableScale
            onPress={() => router.push("/(tabs)/epreuves")}
            style={{
              marginTop: 12,
              backgroundColor: COLORS.orange,
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Ionicons name="add-circle" size={22} color={COLORS.white} />
            <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.white }}>{t("newCorrection")}</Text>
          </PressableScale>
        </ScrollView>
      )}
    </View>
  );
}
