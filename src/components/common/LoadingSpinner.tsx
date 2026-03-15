import React from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { COLORS } from "../../constants/theme";

interface LoadingSpinnerProps {
  message?: string;
  size?: "small" | "large";
}

export function LoadingSpinner({
  message,
  size = "large",
}: LoadingSpinnerProps) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <ActivityIndicator size={size} color={COLORS.orange} />
      {message && (
        <Text
          style={{
            marginTop: 16,
            fontSize: 16,
            color: COLORS.gray500,
            textAlign: "center",
          }}
        >
          {message}
        </Text>
      )}
    </View>
  );
}
