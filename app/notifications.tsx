import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useLanguage } from "../src/contexts/LanguageContext";
import { useUser } from "../src/contexts/UserContext";
import { PressableScale } from "../src/components/common/PressableScale";
import { fetchNotifications, markNotificationRead } from "../src/services/appService";

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMin / 60);
  const diffD = Math.floor(diffH / 24);

  if (diffMin < 60) return `Il y a ${diffMin}min`;
  if (diffH < 24) return `Il y a ${diffH}h`;
  if (diffD === 1) return "Hier";
  return `Il y a ${diffD} jours`;
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const { deviceId } = useUser();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(async () => {
    try {
      const data = await fetchNotifications(deviceId);
      setNotifications(data);
    } catch (err) {
      console.error("Failed to load notifications:", err);
    } finally {
      setLoading(false);
    }
  }, [deviceId]);

  useFocusEffect(
    useCallback(() => {
      loadNotifications();
    }, [loadNotifications])
  );

  const handlePress = async (notif: any) => {
    if (!notif.read) {
      await markNotificationRead(notif.id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
      );
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.gray100 }}>
      {/* Header */}
      <LinearGradient
        colors={[COLORS.navy, COLORS.navy700]}
        style={{ paddingTop: insets.top + 10, paddingHorizontal: 20, paddingBottom: 24 }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <PressableScale onPress={() => router.back()}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.1)", justifyContent: "center", alignItems: "center" }}>
              <Ionicons name="arrow-back" size={22} color={COLORS.white} />
            </View>
          </PressableScale>
          <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.white, marginLeft: 12, flex: 1 }}>
            {t("notifications")}
          </Text>
          {unreadCount > 0 && (
            <View style={{ backgroundColor: COLORS.orange, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 }}>
              <Text style={{ fontSize: 13, fontWeight: "700", color: COLORS.white }}>{unreadCount}</Text>
            </View>
          )}
        </View>
      </LinearGradient>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={COLORS.orange} />
        </View>
      ) : (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
          {notifications.map((notif) => (
            <PressableScale key={notif.id} onPress={() => handlePress(notif)}>
              <View
                style={{
                  backgroundColor: COLORS.white,
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 10,
                  flexDirection: "row",
                  alignItems: "flex-start",
                  borderLeftWidth: notif.read ? 0 : 3,
                  borderLeftColor: notif.read ? "transparent" : COLORS.orange,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.04,
                  shadowRadius: 4,
                  elevation: 1,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    backgroundColor: (notif.icon_color || "#3b82f6") + "15",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 14,
                  }}
                >
                  <Ionicons name={(notif.icon || "notifications") as any} size={22} color={notif.icon_color || "#3b82f6"} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: notif.read ? "500" : "700", color: COLORS.navy }}>
                    {notif.title}
                  </Text>
                  <Text style={{ fontSize: 13, color: COLORS.gray500, marginTop: 4, lineHeight: 18 }}>
                    {notif.description}
                  </Text>
                  <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 6 }}>
                    {timeAgo(notif.created_at)}
                  </Text>
                </View>
                {!notif.read && (
                  <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.orange, marginTop: 4 }} />
                )}
              </View>
            </PressableScale>
          ))}

          {notifications.length === 0 && (
            <View style={{ alignItems: "center", paddingTop: 40 }}>
              <Ionicons name="notifications-off-outline" size={48} color={COLORS.gray400} />
              <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 12 }}>
                Aucune notification
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </View>
  );
}
