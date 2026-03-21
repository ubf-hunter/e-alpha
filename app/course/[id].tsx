import React, { useState, useEffect, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useUser } from "../../src/contexts/UserContext";
import { PressableScale } from "../../src/components/common/PressableScale";
import { ProgressBar } from "../../src/components/common/ProgressBar";
import { fetchCourseDetail, ChapterWithLessons } from "../../src/services/courseService";

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId } = useUser();
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [courseInfo, setCourseInfo] = useState<{ name: string; icon: string; color: string } | null>(null);
  const [chapters, setChapters] = useState<ChapterWithLessons[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCourse = useCallback(async () => {
    try {
      const data = await fetchCourseDetail(id || "maths", deviceId);
      if (data) {
        setCourseInfo(data.course);
        setChapters(data.chapters);
      }
    } catch (err) {
      console.error("Failed to load course:", err);
    } finally {
      setLoading(false);
    }
  }, [id, deviceId]);

  useFocusEffect(
    useCallback(() => {
      loadCourse();
    }, [loadCourse])
  );

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.gray100, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={COLORS.orange} />
      </View>
    );
  }

  if (!courseInfo) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.gray100, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: COLORS.gray500 }}>Cours non trouve</Text>
      </View>
    );
  }

  const totalLessons = chapters.reduce((sum, ch) => sum + ch.total_lessons, 0);
  const completedLessons = chapters.reduce((sum, ch) => sum + ch.lessonsCompleted, 0);
  const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  const toggleChapter = (chapterId: string) => {
    setExpandedChapter(expandedChapter === chapterId ? null : chapterId);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
          <Text style={{ fontSize: 16, fontWeight: "600", color: COLORS.white, marginLeft: 12 }}>
            {t("courses")}
          </Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: courseInfo.color + "25", justifyContent: "center", alignItems: "center", marginRight: 16 }}>
            <Ionicons name={courseInfo.icon as any} size={28} color={courseInfo.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white }}>{courseInfo.name}</Text>
            <Text style={{ fontSize: 13, color: COLORS.gray400, marginTop: 4 }}>
              {completedLessons}/{totalLessons} {t("lessonsCount")} • {Math.round(overallProgress)}% {t("completed")}
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 16 }}>
          <ProgressBar progress={overallProgress} color={courseInfo.color} backgroundColor="rgba(255,255,255,0.1)" height={6} />
        </View>
      </LinearGradient>

      {/* Chapters list */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        {chapters.map((chapter, index) => {
          const chProgress = chapter.total_lessons > 0 ? (chapter.lessonsCompleted / chapter.total_lessons) * 100 : 0;
          const isExpanded = expandedChapter === chapter.id;
          const isCurrentChapter = chapter.lessonsCompleted > 0 && chapter.lessonsCompleted < chapter.total_lessons;

          return (
            <View key={chapter.id} style={{ marginBottom: 12 }}>
              <PressableScale onPress={() => toggleChapter(chapter.id)}>
                <View
                  style={{
                    backgroundColor: COLORS.white,
                    borderRadius: 16,
                    padding: 16,
                    borderWidth: isCurrentChapter ? 2 : 0,
                    borderColor: isCurrentChapter ? courseInfo.color : "transparent",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.05,
                    shadowRadius: 6,
                    elevation: 2,
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: chProgress === 100 ? "#22c55e" : courseInfo.color + "15",
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: 12,
                      }}
                    >
                      {chProgress === 100 ? (
                        <Ionicons name="checkmark" size={20} color={COLORS.white} />
                      ) : (
                        <Text style={{ fontSize: 14, fontWeight: "700", color: courseInfo.color }}>{index + 1}</Text>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 15, fontWeight: "700", color: COLORS.navy }}>{chapter.title}</Text>
                      <Text style={{ fontSize: 12, color: COLORS.gray500, marginTop: 2 }}>
                        {chapter.lessonsCompleted}/{chapter.total_lessons} {t("lessonsCount")}
                      </Text>
                    </View>
                    <Ionicons name={isExpanded ? "chevron-up" : "chevron-down"} size={20} color={COLORS.gray400} />
                  </View>

                  {chProgress > 0 && chProgress < 100 && (
                    <View style={{ marginTop: 10 }}>
                      <ProgressBar progress={chProgress} color={courseInfo.color} height={4} />
                    </View>
                  )}

                  {isCurrentChapter && (
                    <PressableScale
                      onPress={() => {
                        const nextLesson = chapter.lessons.find((l) => !l.completed);
                        if (nextLesson) router.push(`/lesson/${nextLesson.id}?course=${id}&chapter=${chapter.id}`);
                      }}
                      style={{
                        marginTop: 12,
                        backgroundColor: courseInfo.color,
                        borderRadius: 10,
                        paddingVertical: 10,
                        alignItems: "center",
                        flexDirection: "row",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <Ionicons name="play" size={16} color={COLORS.white} />
                      <Text style={{ fontSize: 14, fontWeight: "700", color: COLORS.white }}>{t("continueText")}</Text>
                    </PressableScale>
                  )}
                </View>
              </PressableScale>

              {/* Expanded lessons list */}
              {isExpanded && (
                <View style={{ marginTop: 4, marginLeft: 20, borderLeftWidth: 2, borderLeftColor: courseInfo.color + "30", paddingLeft: 16 }}>
                  {chapter.lessons.map((lesson, li) => (
                    <PressableScale
                      key={lesson.id}
                      onPress={() => router.push(`/lesson/${lesson.id}?course=${id}&chapter=${chapter.id}`)}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        paddingVertical: 12,
                        paddingHorizontal: 12,
                        backgroundColor: COLORS.white,
                        borderRadius: 10,
                        marginBottom: 4,
                      }}
                    >
                      <View
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 14,
                          backgroundColor: lesson.completed ? "#22c55e" : "#f3f4f6",
                          justifyContent: "center",
                          alignItems: "center",
                          marginRight: 10,
                        }}
                      >
                        {lesson.completed ? (
                          <Ionicons name="checkmark" size={16} color={COLORS.white} />
                        ) : (
                          <Text style={{ fontSize: 11, fontWeight: "600", color: COLORS.gray500 }}>{li + 1}</Text>
                        )}
                      </View>
                      <Text
                        style={{
                          flex: 1,
                          fontSize: 14,
                          fontWeight: lesson.completed ? "500" : "600",
                          color: lesson.completed ? COLORS.gray500 : COLORS.navy,
                        }}
                      >
                        {lesson.title}
                      </Text>
                      <Ionicons name="chevron-forward" size={16} color={COLORS.gray400} />
                    </PressableScale>
                  ))}
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
