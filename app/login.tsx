import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  Dimensions,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useLanguage } from "../src/contexts/LanguageContext";
import { useUser } from "../src/contexts/UserContext";
import { signIn } from "../src/services/authService";

const { width, height } = Dimensions.get("window");

function PressableScale({
  onPress,
  disabled,
  style,
  children,
}: {
  onPress: () => void;
  disabled?: boolean;
  style?: any;
  children: React.ReactNode;
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={() => Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start()}
      disabled={disabled}
      activeOpacity={0.9}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>{children}</Animated.View>
    </TouchableOpacity>
  );
}

export default function LoginScreen() {
  const { t } = useLanguage();
  const { loginUser } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setError("");

    if (!username.trim() || !password) {
      setError(t("errorFillAllFields"));
      return;
    }

    setIsLoading(true);

    const result = await signIn(username.trim(), password);

    if (!result.success) {
      setIsLoading(false);
      if (result.error === "INVALID_CREDENTIALS") {
        setError(t("errorInvalidCredentials"));
      } else {
        setError(result.error || "Erreur inconnue");
      }
      return;
    }

    if (result.userId) {
      await loginUser(result.userId);
    }

    setIsLoading(false);
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.white }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* Header */}
      <View
        style={{
          height: height * 0.35,
          backgroundColor: COLORS.navy,
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: COLORS.orange,
            justifyContent: "center",
            alignItems: "center",
            shadowColor: COLORS.orange,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.4,
            shadowRadius: 16,
            elevation: 8,
          }}
        >
          <Ionicons name="lock-open" size={50} color={COLORS.white} />
        </View>
      </View>

      {/* Form */}
      <View
        style={{
          flex: 1,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -30,
          backgroundColor: COLORS.white,
          paddingHorizontal: 24,
          paddingTop: 30,
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: "800", color: COLORS.navy }}>
          {t("loginTitle")}
        </Text>
        <Text style={{ fontSize: 15, color: COLORS.gray500, marginTop: 6 }}>
          {t("loginSubtitle")}
        </Text>

        {error ? (
          <View
            style={{
              marginTop: 16,
              backgroundColor: "#fef2f2",
              borderRadius: 10,
              padding: 12,
              borderWidth: 1,
              borderColor: "#fecaca",
            }}
          >
            <Text style={{ fontSize: 13, color: "#dc2626", fontWeight: "600" }}>{error}</Text>
          </View>
        ) : null}

        {/* Username */}
        <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 24, marginBottom: 6 }}>
          {t("username")}
        </Text>
        <TextInput
          value={username}
          onChangeText={(text) => setUsername(text.replace(/\s/g, ""))}
          placeholder={t("usernamePlaceholder")}
          placeholderTextColor={COLORS.gray400}
          autoCapitalize="none"
          autoCorrect={false}
          style={{
            borderWidth: 2,
            borderColor: username ? COLORS.orange : "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
            color: COLORS.navy,
            backgroundColor: username ? COLORS.orange50 : "#fafafa",
          }}
        />

        {/* Password */}
        <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 16, marginBottom: 6 }}>
          {t("password")}
        </Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder={t("passwordPlaceholder")}
          placeholderTextColor={COLORS.gray400}
          secureTextEntry
          style={{
            borderWidth: 2,
            borderColor: password ? COLORS.orange : "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
            color: COLORS.navy,
            backgroundColor: password ? COLORS.orange50 : "#fafafa",
          }}
        />

        {/* Login Button */}
        <PressableScale
          onPress={handleLogin}
          disabled={isLoading}
          style={{
            marginTop: 28,
            backgroundColor: isLoading ? COLORS.gray400 : COLORS.orange,
            borderRadius: 14,
            paddingVertical: 16,
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "center",
            gap: 8,
            shadowColor: COLORS.orange,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <>
              <Text style={{ fontSize: 18, fontWeight: "700", color: COLORS.white }}>
                {t("login")}
              </Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
            </>
          )}
        </PressableScale>

        {/* Sign up link */}
        <TouchableOpacity
          onPress={() => router.replace("/onboarding")}
          style={{ marginTop: 20, alignItems: "center", paddingVertical: 8 }}
        >
          <Text style={{ fontSize: 14, color: COLORS.gray500 }}>
            {t("noAccount")}{" "}
            <Text style={{ color: COLORS.orange, fontWeight: "700" }}>{t("signUp")}</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
