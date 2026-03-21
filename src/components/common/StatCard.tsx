import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
  suffix?: string;
}

export function StatCard({ icon, value, label, suffix }: StatCardProps) {
  return (
    <LinearGradient
      colors={["#1e2d4a", "#162038"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        flex: 1,
        borderRadius: 16,
        padding: 14,
        alignItems: "center",
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: "rgba(255,107,53,0.12)",
      }}
    >
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          backgroundColor: "rgba(255,107,53,0.15)",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name={icon} size={18} color={COLORS.orange} />
      </View>
      <View style={{ flexDirection: "row", alignItems: "baseline", marginTop: 6 }}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "800",
            color: COLORS.white,
          }}
        >
          {value}
        </Text>
        {suffix && (
          <Text style={{ fontSize: 12, fontWeight: "600", color: COLORS.orange, marginLeft: 3 }}>
            {suffix}
          </Text>
        )}
      </View>
      {label ? (
        <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 3, fontWeight: "500" }}>
          {label}
        </Text>
      ) : null}
    </LinearGradient>
  );
}
