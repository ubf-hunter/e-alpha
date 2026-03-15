import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/theme";
import { useUser } from "../../contexts/UserContext";
import { useLanguage } from "../../contexts/LanguageContext";

export function Header() {
  const insets = useSafeAreaInsets();
  const { displayName } = useUser();
  const { t } = useLanguage();

  return (
    <View
      style={{
        paddingTop: insets.top + 10,
        paddingHorizontal: 20,
        paddingBottom: 24,
        backgroundColor: COLORS.navy,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 16 }}>
        <Text style={{ fontSize: 26, fontWeight: "800", color: COLORS.white }}>
          {t("hi")}{" "}
          <Text style={{ color: COLORS.orange }}>{displayName || "Kevin"}</Text> !
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.gray400, marginTop: 4 }}>
          {t("readyToConquer")}
        </Text>
      </View>
    </View>
  );
}
