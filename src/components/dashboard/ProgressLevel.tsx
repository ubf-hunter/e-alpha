import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";
import { useUser } from "../../contexts/UserContext";

export function ProgressLevel() {
  const { level, levelProgress } = useUser();

  return (
    <View
      style={{
        marginHorizontal: 20,
        marginTop: 16,
        backgroundColor: COLORS.navy700,
        borderRadius: 14,
        padding: 16,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
        }}
      >
        <Text style={{ fontSize: 15, fontWeight: "700", color: COLORS.white }}>
          {level}
        </Text>
        <Text style={{ fontSize: 15, fontWeight: "600", color: COLORS.orange }}>
          {levelProgress}%
        </Text>
      </View>
      <View
        style={{
          height: 8,
          backgroundColor: "rgba(255,255,255,0.08)",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <LinearGradient
          colors={[COLORS.orange, "#ffb347"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            height: "100%",
            width: `${levelProgress}%`,
            borderRadius: 4,
          }}
        />
      </View>
    </View>
  );
}
