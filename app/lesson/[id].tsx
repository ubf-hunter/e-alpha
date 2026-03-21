import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useUser } from "../../src/contexts/UserContext";
import { PressableScale } from "../../src/components/common/PressableScale";
import { fetchLessonContent, markLessonComplete, LessonContent } from "../../src/services/courseService";

export default function LessonDetailScreen() {
  const { id, course, chapter } = useLocalSearchParams<{ id: string; course: string; chapter: string }>();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId, addPoints } = useUser();
  const [isCompleted, setIsCompleted] = useState(false);
  const [lessonData, setLessonData] = useState<LessonContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLesson();
  }, [id]);

  async function loadLesson() {
    try {
      const data = await fetchLessonContent(id || "");
      setLessonData(data);
    } catch (err) {
      console.error("Failed to load lesson:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleComplete() {
    if (!id || !deviceId) return;
    const success = await markLessonComplete(deviceId, id);
    if (success) {
      setIsCompleted(true);
      await addPoints(10);
    }
  }

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.gray100, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={COLORS.orange} />
      </View>
    );
  }

  const title = lessonData?.title || `Lecon ${id}`;
  const chapterName = lessonData?.chapter || `Chapitre`;
  const courseName = lessonData?.course || "Cours";
  const content = lessonData?.content?.length
    ? lessonData.content
    : ["Cette lecon est en cours de preparation.", "Le contenu complet sera bientot disponible."];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 20 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
        </View>

        {/* Breadcrumb */}
        <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap" }}>
          <Text style={{ fontSize: 12, color: COLORS.gray400 }}>{courseName}</Text>
          <Ionicons name="chevron-forward" size={12} color={COLORS.gray400} style={{ marginHorizontal: 4 }} />
          <Text style={{ fontSize: 12, color: COLORS.gray400 }}>{chapterName}</Text>
        </View>

        <Text style={{ fontSize: 22, fontWeight: "800", color: COLORS.white, marginTop: 8 }}>
          {title}
        </Text>
      </LinearGradient>

      {/* Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {content.map((paragraph, index) => (
          <View
            key={index}
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 16,
              padding: 20,
              marginBottom: 12,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.04,
              shadowRadius: 4,
              elevation: 1,
            }}
          >
            <Text
              style={{
                fontSize: 15,
                lineHeight: 24,
                color: COLORS.navy,
              }}
            >
              {paragraph}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom action bar */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: COLORS.white,
          paddingHorizontal: 20,
          paddingVertical: 16,
          paddingBottom: insets.bottom + 16,
          borderTopWidth: 1,
          borderTopColor: "#f3f4f6",
          flexDirection: "row",
          gap: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 4,
        }}
      >
        <PressableScale
          onPress={() => router.back()}
          style={{
            flex: 1,
            backgroundColor: "#f3f4f6",
            borderRadius: 14,
            paddingVertical: 14,
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <Ionicons name="arrow-back" size={18} color={COLORS.navy} />
          <Text style={{ fontSize: 15, fontWeight: "600", color: COLORS.navy }}>{t("previous")}</Text>
        </PressableScale>

        <PressableScale
          onPress={handleComplete}
          disabled={isCompleted}
          style={{
            flex: 2,
            backgroundColor: isCompleted ? "#22c55e" : COLORS.orange,
            borderRadius: 14,
            paddingVertical: 14,
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "center",
            gap: 6,
          }}
        >
          <Ionicons name={isCompleted ? "checkmark-circle" : "checkmark"} size={20} color={COLORS.white} />
          <Text style={{ fontSize: 15, fontWeight: "700", color: COLORS.white }}>
            {isCompleted ? t("completed") : t("markComplete")}
          </Text>
        </PressableScale>
      </View>
    </View>
  );
}
