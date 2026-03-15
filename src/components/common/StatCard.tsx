import React from "react";
import { View, Text } from "react-native";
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
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.navy700,
        borderRadius: 16,
        padding: 12,
        alignItems: "center",
        marginHorizontal: 4,
      }}
    >
      <Ionicons name={icon} size={18} color={COLORS.orange} />
      <View style={{ flexDirection: "row", alignItems: "baseline", marginTop: 4 }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: COLORS.white,
          }}
        >
          {value}
        </Text>
        {suffix && (
          <Text style={{ fontSize: 12, color: COLORS.orange, marginLeft: 2 }}>
            {suffix}
          </Text>
        )}
      </View>
      <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 2 }}>
        {label}
      </Text>
    </View>
  );
}
