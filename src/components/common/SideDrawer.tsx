import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../../constants/theme";
import { useUser } from "../../contexts/UserContext";
import { useLanguage } from "../../contexts/LanguageContext";

const SCREEN_WIDTH = Dimensions.get("window").width;
const DRAWER_WIDTH = Math.min(SCREEN_WIDTH * 0.78, 320);

interface SideDrawerProps {
  visible: boolean;
  onClose: () => void;
}

interface MenuItem {
  icon: keyof typeof Ionicons.glyphMap;
  labelKey: string;
  route?: string;
  color?: string;
  onPress?: () => void;
}

export function SideDrawer({ visible, onClose }: SideDrawerProps) {
  const insets = useSafeAreaInsets();
  const { displayName, level, logout } = useUser();
  const { t } = useLanguage();
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (visible) {
      setShouldRender(true);
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          damping: 20,
          stiffness: 200,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (shouldRender) {
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -DRAWER_WIDTH,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => setShouldRender(false));
    }
  }, [visible]);

  const navigateTo = (route: string) => {
    onClose();
    setTimeout(() => router.push(route as any), 100);
  };

  const handleLogout = () => {
    onClose();
    setTimeout(async () => {
      await logout();
      router.replace("/login");
    }, 100);
  };

  const initials = (displayName || "U").charAt(0).toUpperCase();

  const navItems: MenuItem[] = [
    { icon: "settings-outline", labelKey: "settings", route: "/settings" },
    { icon: "time-outline", labelKey: "correctionHistory", route: "/history" },
    { icon: "location-outline", labelKey: "examCenters", route: "/centres" },
    { icon: "notifications-outline", labelKey: "notifications", route: "/notifications" },
  ];

  const utilityItems: MenuItem[] = [
    { icon: "help-circle-outline", labelKey: "help" },
    { icon: "share-social-outline", labelKey: "shareApp" },
    { icon: "information-circle-outline", labelKey: "about" },
  ];

  if (!shouldRender) return null;

  return (
    <Modal transparent visible={shouldRender} animationType="none" onRequestClose={onClose}>
      <View style={styles.container}>
        {/* Overlay */}
        <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          <TouchableOpacity style={styles.overlayTouch} activeOpacity={1} onPress={onClose} />
        </Animated.View>

        {/* Drawer Panel */}
        <Animated.View
          style={[
            styles.drawer,
            { width: DRAWER_WIDTH, transform: [{ translateX }] },
          ]}
        >
          {/* User Header */}
          <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <Text style={styles.displayName}>{displayName || "Utilisateur"}</Text>
            {level ? (
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>{level}</Text>
              </View>
            ) : null}
          </View>

          {/* Navigation Items */}
          <View style={styles.menuSection}>
            {navItems.map((item) => (
              <TouchableOpacity
                key={item.labelKey}
                style={styles.menuItem}
                activeOpacity={0.7}
                onPress={() => item.route && navigateTo(item.route)}
              >
                <Ionicons name={item.icon} size={22} color={COLORS.navy} />
                <Text style={styles.menuLabel}>{t(item.labelKey)}</Text>
                <Ionicons name="chevron-forward" size={16} color={COLORS.gray400} />
              </TouchableOpacity>
            ))}

            <View style={styles.separator} />

            {utilityItems.map((item) => (
              <TouchableOpacity
                key={item.labelKey}
                style={styles.menuItem}
                activeOpacity={0.7}
                onPress={item.onPress}
              >
                <Ionicons name={item.icon} size={22} color={COLORS.navy} />
                <Text style={styles.menuLabel}>{t(item.labelKey)}</Text>
                <Ionicons name="chevron-forward" size={16} color={COLORS.gray400} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={22} color="#ef4444" />
              <Text style={[styles.menuLabel, { color: "#ef4444" }]}>{t("logout")}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  overlayTouch: {
    flex: 1,
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: COLORS.white,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.orange,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.white,
  },
  displayName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.white,
  },
  levelBadge: {
    marginTop: 8,
    alignSelf: "flex-start",
    backgroundColor: COLORS.orange,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.white,
  },
  menuSection: {
    flex: 1,
    paddingTop: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: COLORS.navy,
    marginLeft: 16,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.gray100,
    marginHorizontal: 20,
    marginVertical: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
    paddingBottom: 20,
  },
});
