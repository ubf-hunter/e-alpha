import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/theme";
import { useUser } from "../../contexts/UserContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { SideDrawer } from "../common/SideDrawer";

export function Header() {
  const insets = useSafeAreaInsets();
  const { displayName } = useUser();
  const { t } = useLanguage();
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <>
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
        <TouchableOpacity onPress={() => setDrawerVisible(true)}>
          <Ionicons name="menu" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/notifications")}>
          <View style={{ position: "relative" }}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.white} />
            <View style={{ position: "absolute", top: -2, right: -2, width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.orange, borderWidth: 2, borderColor: COLORS.navy }} />
          </View>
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
    <SideDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
    </>
  );
}
