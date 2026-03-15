import React from "react";
import { View, Text } from "react-native";
import { COLORS } from "../../constants/theme";

interface ProgressBarProps {
  progress: number; // 0 to 100
  height?: number;
  color?: string;
  backgroundColor?: string;
  showLabel?: boolean;
  label?: string;
}

export function ProgressBar({
  progress,
  height = 8,
  color = COLORS.orange,
  backgroundColor = "#e5e7eb",
  showLabel = false,
  label,
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <View>
      {showLabel && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          {label && (
            <Text style={{ fontSize: 12, color: COLORS.gray500 }}>{label}</Text>
          )}
          <Text style={{ fontSize: 12, color: COLORS.gray500 }}>
            {Math.round(clampedProgress)}%
          </Text>
        </View>
      )}
      <View
        style={{
          height,
          backgroundColor,
          borderRadius: height / 2,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${clampedProgress}%`,
            backgroundColor: color,
            borderRadius: height / 2,
          }}
        />
      </View>
    </View>
  );
}
