import React, { useState, useEffect, useCallback } from "react";
import { View, Text, TextInput, ScrollView, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../src/constants/theme";
import { useLanguage } from "../../src/contexts/LanguageContext";
import { useUser } from "../../src/contexts/UserContext";
import { PressableScale } from "../../src/components/common/PressableScale";
import { fetchCourses, CourseWithProgress } from "../../src/services/courseService";

export default function CoursesScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId } = useUser();
  const [search, setSearch] = useState("");
  const [subjects, setSubjects] = useState<CourseWithProgress[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCourses = useCallback(async () => {
    try {
      const data = await fetchCourses(deviceId);
      setSubjects(data);
    } catch (err) {
      console.error("Failed to load courses:", err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  // Reload on screen focus
  useFocusEffect(
    useCallback(() => {
      loadCourses();
    }, [loadCourses])
  );

  const filteredSubjects = subjects.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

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
        <Text style={{ fontSize: 26, fontWeight: "800", color: COLORS.white }}>
          {t("courses")}
        </Text>

        {/* Search bar */}
        <View
          style={{
            marginTop: 16,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 12,
          }}
        >
          <Ionicons name="search" size={18} color={COLORS.gray400} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={t("searchCourses")}
            placeholderTextColor={COLORS.gray400}
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 15,
              color: COLORS.white,
            }}
          />
          {search.length > 0 && (
            <PressableScale onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color={COLORS.gray400} />
            </PressableScale>
          )}
        </View>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={COLORS.orange} />
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, paddingBottom: 30, gap: 12 }}
          showsVerticalScrollIndicator={false}
        >
          {filteredSubjects.map((subject) => (
            <PressableScale
              key={subject.id}
              onPress={() => router.push(`/course/${subject.id}`)}
              style={{
                backgroundColor: COLORS.white,
                borderRadius: 18,
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 6,
                elevation: 2,
              }}
            >
              <View
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  backgroundColor: subject.color + "15",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 14,
                }}
              >
                <Ionicons name={subject.icon as any} size={26} color={subject.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.navy }}>
                  {subject.title}
                </Text>
                <Text style={{ fontSize: 13, color: COLORS.gray500, marginTop: 3 }}>
                  {subject.total_chapters} chapitres
                </Text>
                {/* Mini progress bar */}
                {subject.progress > 0 && (
                  <View style={{ marginTop: 8 }}>
                    <View
                      style={{
                        height: 4,
                        backgroundColor: "#f3f4f6",
                        borderRadius: 2,
                        overflow: "hidden",
                      }}
                    >
                      <View
                        style={{
                          height: "100%",
                          width: `${subject.progress}%`,
                          backgroundColor: subject.color,
                          borderRadius: 2,
                        }}
                      />
                    </View>
                    <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 3 }}>
                      {subject.progress}%
                    </Text>
                  </View>
                )}
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
            </PressableScale>
          ))}

          {filteredSubjects.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <Ionicons name="search" size={48} color={COLORS.gray400} />
              <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 12 }}>
                Aucun cours trouve
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
