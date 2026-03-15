import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";
import { useLanguage } from "../../contexts/LanguageContext";

export function MemberBanner() {
  const { t } = useLanguage();

  return (
    <View
      style={{
        marginHorizontal: 20,
        marginTop: 20,
        backgroundColor: COLORS.orange,
        borderRadius: 20,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Profile icon */}
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: COLORS.orange600,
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
        <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>
          lorem ipsum
        </Text>
        <TouchableOpacity
          style={{
            marginTop: 8,
            backgroundColor: COLORS.white,
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 8,
            alignSelf: "flex-start",
          }}
        >
          <Text style={{ fontSize: 12, color: COLORS.orange, fontWeight: "600" }}>
            lorem ipsum
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
