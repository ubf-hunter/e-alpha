import React from "react";
import { View, Text } from "react-native";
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
        borderRadius: 12,
        padding: 14,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.white }}>
          {level}
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.gray400 }}>
          {levelProgress}%
        </Text>
      </View>
      <View
        style={{
          height: 6,
          backgroundColor: COLORS.navy800,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${levelProgress}%`,
            backgroundColor: "#22c55e",
            borderRadius: 3,
          }}
        />
      </View>
    </View>
  );
}
