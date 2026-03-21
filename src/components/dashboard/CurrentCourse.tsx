import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Card } from "../common/Card";
import { ProgressBar } from "../common/ProgressBar";
import { PressableScale } from "../common/PressableScale";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";
import { useUser } from "../../contexts/UserContext";
import { fetchCurrentCourse, CurrentCourseData } from "../../services/courseService";

export function CurrentCourse() {
  const { t } = useLanguage();
  const { deviceId } = useUser();
  const router = useRouter();
  const [course, setCourse] = useState<CurrentCourseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (deviceId) {
      fetchCurrentCourse(deviceId)
        .then(setCourse)
        .catch(() => setCourse(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [deviceId]);

  if (loading) {
    return (
      <Card style={{ marginHorizontal: 20, marginTop: 16, height: 80 }}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 13, color: COLORS.gray400 }}>...</Text>
        </View>
      </Card>
    );
  }

  if (!course) {
    return (
      <Card style={{ marginHorizontal: 20, marginTop: 16 }}>
        <View style={{ alignItems: "center", paddingVertical: 8 }}>
          <Ionicons name="book-outline" size={32} color={COLORS.gray400} />
          <Text style={{ fontSize: 14, color: COLORS.gray500, marginTop: 8, textAlign: "center" }}>
            {t("noCourseYet")}
          </Text>
          <PressableScale
            onPress={() => router.push("/(tabs)/cours")}
            style={{
              marginTop: 12,
              backgroundColor: COLORS.orange,
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 10,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: "700", color: COLORS.white }}>
              {t("startLearning")}
            </Text>
          </PressableScale>
        </View>
      </Card>
    );
  }

  const progress = course.totalLessons > 0
    ? (course.completedLessons / course.totalLessons) * 100
    : 0;

  return (
    <Card style={{ marginHorizontal: 20, marginTop: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundColor: course.courseColor || COLORS.navy,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
          }}
        >
          <Ionicons
            name={(course.courseIcon as any) || "book"}
            size={24}
            color={COLORS.white}
          />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap" }}>
            <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
              {course.courseTitle}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={12}
              color={COLORS.gray400}
              style={{ marginHorizontal: 4 }}
            />
            <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
              {course.chapterTitle}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={12}
              color={COLORS.gray400}
              style={{ marginHorizontal: 4 }}
            />
            <Text
              style={{ fontSize: 12, fontWeight: "600", color: COLORS.navy }}
              numberOfLines={1}
            >
              {course.lessonTitle}
            </Text>
          </View>
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <ProgressBar progress={progress} color="#3b82f6" height={6} />
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 8,
        }}
      >
        <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
          {course.completedLessons} {t("lessonsOf")} {course.totalLessons}{" "}
          {t("lessons")}
        </Text>
        <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
          {Math.round(progress)}% {t("completed")}
        </Text>
      </View>
    </Card>
  );
}
