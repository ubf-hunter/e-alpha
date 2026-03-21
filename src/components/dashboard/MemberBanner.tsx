import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";
import { PressableScale } from "../common/PressableScale";

export function MemberBanner() {
  const { t } = useLanguage();
  const router = useRouter();

  return (
    <LinearGradient
      colors={[COLORS.orange, "#ff8f5e"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 20,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Decorative circle in background */}
      <View
        style={{
          position: "absolute",
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: "rgba(255,255,255,0.1)",
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: -30,
          left: 60,
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: "rgba(255,255,255,0.05)",
        }}
      />

      {/* Profile icon */}
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: "rgba(255,255,255,0.2)",
          justifyContent: "center",
          alignItems: "center",
          marginRight: 16,
        }}
      >
        <Ionicons name="person" size={30} color={COLORS.white} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "700", color: COLORS.white }}>
          {t("newMember")}
        </Text>
        <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 4 }}>
          {t("memberSubtitle")}
        </Text>
        <PressableScale
          onPress={() => router.push("/(tabs)/cours")}
          style={{
            marginTop: 10,
            backgroundColor: COLORS.white,
            paddingHorizontal: 18,
            paddingVertical: 8,
            borderRadius: 10,
            alignSelf: "flex-start",
          }}
        >
          <Text style={{ fontSize: 13, color: COLORS.orange, fontWeight: "700" }}>
            {t("memberCta")}
          </Text>
        </PressableScale>
      </View>
    </LinearGradient>
  );
}
