import React from "react";
import { View, Text, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../common/Card";
import { ProgressBar } from "../common/ProgressBar";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";

export function CurrentCourse() {
  const { t } = useLanguage();

  // Mock data for MVP
  const course = {
    subject: "Maths",
    chapter: "Chap 12",
    lesson: "Suite Numériques",
    completedLessons: 23,
    totalLessons: 50,
  };

  const progress = (course.completedLessons / course.totalLessons) * 100;

  return (
    <Card style={{ marginHorizontal: 20, marginTop: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundColor: COLORS.navy,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
          }}
        >
          <Ionicons name="calculator" size={24} color={COLORS.orange} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
              {course.subject}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={12}
              color={COLORS.gray400}
              style={{ marginHorizontal: 4 }}
            />
            <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
              {course.chapter}
            </Text>
            <Ionicons
              name="chevron-forward"
              size={12}
              color={COLORS.gray400}
              style={{ marginHorizontal: 4 }}
            />
            <Text
              style={{ fontSize: 12, fontWeight: "600", color: COLORS.navy }}
            >
              {course.lesson}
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
