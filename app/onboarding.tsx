import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  TextInput,
  ViewToken,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useUser } from "../src/contexts/UserContext";
import { useLanguage } from "../src/contexts/LanguageContext";
import { signUp, fetchSchools, School } from "../src/services/authService";

const { width, height } = Dimensions.get("window");

/* ─────────── Cross / Plus pattern component ─────────── */
function CrossShape({
  size,
  color,
  opacity = 1,
  rotation = 0,
  top,
  left,
  right,
  bottom,
}: {
  size: number;
  color: string;
  opacity?: number;
  rotation?: number;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
}) {
  const thickness = size * 0.3;
  return (
    <View
      style={{
        position: "absolute",
        top,
        left,
        right,
        bottom,
        width: size,
        height: size,
        opacity,
        transform: [{ rotate: `${rotation}deg` }],
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          width: size,
          height: thickness,
          backgroundColor: color,
          borderRadius: thickness / 2,
        }}
      />
      <View
        style={{
          position: "absolute",
          width: thickness,
          height: size,
          backgroundColor: color,
          borderRadius: thickness / 2,
        }}
      />
    </View>
  );
}

/* ─────────── Round flag component ─────────── */
function RoundFlag({ type, size = 40 }: { type: "en" | "fr"; size?: number }) {
  if (type === "en") {
    return (
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: "#012169",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <View style={{ position: "absolute", width: size, height: size * 0.2, backgroundColor: "#fff" }} />
        <View style={{ position: "absolute", width: size * 0.2, height: size, backgroundColor: "#fff" }} />
        <View style={{ position: "absolute", width: size, height: size * 0.1, backgroundColor: "#C8102E" }} />
        <View style={{ position: "absolute", width: size * 0.1, height: size, backgroundColor: "#C8102E" }} />
      </View>
    );
  }
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, overflow: "hidden", flexDirection: "row" }}
    >
      <View style={{ flex: 1, backgroundColor: "#002395" }} />
      <View style={{ flex: 1, backgroundColor: "#ffffff" }} />
      <View style={{ flex: 1, backgroundColor: "#ED2939" }} />
    </View>
  );
}

/* ─────────── Pressable button with scale feedback ─────────── */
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

  const onPressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  return (
    <TouchableOpacity onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut} disabled={disabled} activeOpacity={0.9}>
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>{children}</Animated.View>
    </TouchableOpacity>
  );
}

/* ─────────── Slide 1: Language Selection ─────────── */
function Slide1() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <View style={{ width, flex: 1 }}>
      <View style={{ height: height * 0.55, backgroundColor: COLORS.navy, overflow: "hidden" }}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <CrossShape size={70} color={COLORS.orange} opacity={0.9} top={30} left={15} rotation={15} />
          <CrossShape size={50} color={COLORS.orange} opacity={0.6} top={50} right={60} rotation={-10} />
          <CrossShape size={90} color={COLORS.orange} opacity={0.4} top={120} left={width * 0.35} rotation={45} />
          <CrossShape size={40} color={COLORS.orange} opacity={0.7} top={80} right={25} rotation={20} />
          <CrossShape size={60} color={COLORS.orange} opacity={0.5} top={220} left={25} rotation={-15} />
          <CrossShape size={80} color={COLORS.orange} opacity={0.3} bottom={80} right={15} rotation={30} />
          <CrossShape size={55} color={COLORS.orange} opacity={0.6} bottom={50} left={50} rotation={-25} />
          <CrossShape size={35} color={COLORS.orange} opacity={0.8} top={160} right={80} rotation={10} />

          <View
            style={{
              width: 120, height: 120, borderRadius: 60,
              backgroundColor: "rgba(255,107,53,0.2)",
              justifyContent: "center", alignItems: "center",
            }}
          >
            <Ionicons name="school" size={70} color={COLORS.white} />
          </View>
        </View>
      </View>

      <View style={{ flex: 1, backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, paddingHorizontal: 30, paddingTop: 30 }}>
        <Text style={{ fontSize: 32, fontWeight: "800", color: COLORS.navy, letterSpacing: -0.5 }}>Alpha</Text>
        <Text style={{ fontSize: 20, fontWeight: "700", color: COLORS.navy, marginTop: 6 }}>{t("welcome")}</Text>
        <Text style={{ fontSize: 15, color: COLORS.gray500, marginTop: 4 }}>{t("selectLanguage")}</Text>

        <View style={{ marginTop: 24, gap: 14 }}>
          {(["en", "fr"] as const).map((lang) => (
            <PressableScale
              key={lang}
              onPress={() => setLanguage(lang)}
              style={{
                flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 18,
                borderRadius: 16, borderWidth: 2,
                borderColor: language === lang ? COLORS.orange : "#e5e7eb",
                backgroundColor: language === lang ? COLORS.orange50 : "#fafafa",
              }}
            >
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: language === lang ? COLORS.orange50 : "#f3f4f6", justifyContent: "center", alignItems: "center", marginRight: 14 }}>
                <RoundFlag type={lang} size={36} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 17, fontWeight: "700", color: COLORS.navy }}>{lang === "en" ? "English" : "Français"}</Text>
                <Text style={{ fontSize: 13, color: COLORS.gray500, marginTop: 1 }}>{lang === "en" ? "Continue in English" : "Continuer en français"}</Text>
              </View>
              {language === lang && <Ionicons name="checkmark-circle" size={24} color={COLORS.orange} />}
            </PressableScale>
          ))}
        </View>
      </View>
    </View>
  );
}

/* ─────────── Slide 2: App Features ─────────── */
function Slide2() {
  const { t } = useLanguage();

  return (
    <View style={{ width, flex: 1 }}>
      <View style={{ height: height * 0.55, backgroundColor: COLORS.navy, justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
        <CrossShape size={50} color={COLORS.orange} opacity={0.15} top={40} left={20} rotation={20} />
        <CrossShape size={40} color={COLORS.orange} opacity={0.1} top={100} right={30} rotation={-15} />
        <CrossShape size={60} color={COLORS.orange} opacity={0.12} bottom={60} left={40} rotation={35} />

        <View style={{ alignItems: "center", gap: 24 }}>
          <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: COLORS.orange, justifyContent: "center", alignItems: "center", shadowColor: COLORS.orange, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 }}>
            <Ionicons name="book" size={44} color={COLORS.white} />
          </View>
          <View style={{ flexDirection: "row", gap: 24 }}>
            {[{ icon: "checkmark-done" as const }, { icon: "trophy" as const }].map((item, i) => (
              <View key={i} style={{ width: 66, height: 66, borderRadius: 33, backgroundColor: COLORS.orange600, justifyContent: "center", alignItems: "center" }}>
                <Ionicons name={item.icon} size={32} color={COLORS.white} />
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={{ flex: 1, backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, paddingHorizontal: 30, paddingTop: 40 }}>
        <Text style={{ fontSize: 26, fontWeight: "800", color: COLORS.navy, letterSpacing: -0.3 }}>{t("discoverApp")}</Text>
        <Text style={{ fontSize: 16, color: COLORS.gray500, marginTop: 16, lineHeight: 24 }}>{t("discoverDesc")}</Text>

        <View style={{ marginTop: 20, gap: 12 }}>
          {[
            { icon: "book-outline" as const, text: "Cours interactifs" },
            { icon: "document-text-outline" as const, text: "Correction IA" },
            { icon: "trophy-outline" as const, text: "Classement & Défis" },
          ].map((item, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.orange50, justifyContent: "center", alignItems: "center" }}>
                <Ionicons name={item.icon} size={18} color={COLORS.orange} />
              </View>
              <Text style={{ fontSize: 15, color: COLORS.navy, fontWeight: "600" }}>{item.text}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

/* ─────────── Slide 3: Registration Form ─────────── */
function Slide3({ onComplete }: { onComplete: (data: { fullName: string; username: string; password: string; schoolId: string }) => void }) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [schools, setSchools] = useState<School[]>([]);
  const [schoolSearch, setSchoolSearch] = useState("");
  const [showSchoolPicker, setShowSchoolPicker] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchSchools().then(setSchools);
  }, []);

  const filteredSchools = schools.filter((s) =>
    s.name.toLowerCase().includes(schoolSearch.toLowerCase())
  );

  const lycees = filteredSchools.filter((s) => s.type === "lycee");
  const colleges = filteredSchools.filter((s) => s.type === "college");

  const handleSubmit = async () => {
    setError("");

    if (!fullName.trim() || !username.trim() || !password || !confirmPassword) {
      setError(t("errorFillAllFields"));
      return;
    }
    if (password.length < 6) {
      setError(t("errorPasswordTooShort"));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("errorPasswordMismatch"));
      return;
    }
    if (!selectedSchool) {
      setError(t("errorSelectSchool"));
      return;
    }

    setIsSubmitting(true);
    onComplete({
      fullName: fullName.trim(),
      username: username.trim().toLowerCase(),
      password,
      schoolId: selectedSchool.id,
    });
  };

  if (showSchoolPicker) {
    return (
      <View style={{ width, flex: 1, backgroundColor: COLORS.white }}>
        {/* School picker header */}
        <View style={{ paddingTop: Platform.OS === "ios" ? 54 : 20, paddingHorizontal: 20, paddingBottom: 12, backgroundColor: COLORS.navy }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity onPress={() => setShowSchoolPicker(false)} style={{ padding: 8 }}>
              <Ionicons name="arrow-back" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: "700", color: COLORS.white, marginLeft: 12 }}>{t("selectSchool")}</Text>
          </View>

          <TextInput
            value={schoolSearch}
            onChangeText={setSchoolSearch}
            placeholder={t("searchSchool")}
            placeholderTextColor={COLORS.gray400}
            style={{
              marginTop: 12, backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: COLORS.white,
            }}
          />
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 20 }}>
          {/* Lycées */}
          {lycees.length > 0 && (
            <>
              <Text style={{ fontSize: 14, fontWeight: "700", color: COLORS.orange, marginTop: 16, marginBottom: 8 }}>
                {t("lycees")} ({lycees.length})
              </Text>
              {lycees.map((school) => (
                <TouchableOpacity
                  key={school.id}
                  onPress={() => { setSelectedSchool(school); setShowSchoolPicker(false); }}
                  style={{
                    paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, marginBottom: 6,
                    backgroundColor: selectedSchool?.id === school.id ? COLORS.orange50 : "#f9fafb",
                    borderWidth: selectedSchool?.id === school.id ? 2 : 1,
                    borderColor: selectedSchool?.id === school.id ? COLORS.orange : "#e5e7eb",
                  }}
                >
                  <Text style={{ fontSize: 15, color: COLORS.navy, fontWeight: selectedSchool?.id === school.id ? "700" : "400" }}>
                    {school.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* Collèges */}
          {colleges.length > 0 && (
            <>
              <Text style={{ fontSize: 14, fontWeight: "700", color: COLORS.orange, marginTop: 16, marginBottom: 8 }}>
                {t("colleges")} ({colleges.length})
              </Text>
              {colleges.map((school) => (
                <TouchableOpacity
                  key={school.id}
                  onPress={() => { setSelectedSchool(school); setShowSchoolPicker(false); }}
                  style={{
                    paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, marginBottom: 6,
                    backgroundColor: selectedSchool?.id === school.id ? COLORS.orange50 : "#f9fafb",
                    borderWidth: selectedSchool?.id === school.id ? 2 : 1,
                    borderColor: selectedSchool?.id === school.id ? COLORS.orange : "#e5e7eb",
                  }}
                >
                  <Text style={{ fontSize: 15, color: COLORS.navy, fontWeight: selectedSchool?.id === school.id ? "700" : "400" }}>
                    {school.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}

          {filteredSchools.length === 0 && (
            <Text style={{ textAlign: "center", color: COLORS.gray400, marginTop: 40 }}>
              Aucune école trouvée
            </Text>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ width, flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        style={{ flex: 1, backgroundColor: COLORS.white }}
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={{ height: height * 0.25, backgroundColor: COLORS.navy, justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
          <CrossShape size={45} color={COLORS.orange} opacity={0.12} top={20} right={30} rotation={25} />
          <CrossShape size={55} color={COLORS.orange} opacity={0.1} bottom={30} left={25} rotation={-20} />

          <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.orange, justifyContent: "center", alignItems: "center", shadowColor: COLORS.orange, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 }}>
            <Ionicons name="person-add" size={40} color={COLORS.white} />
          </View>
        </View>

        {/* Form */}
        <View style={{ borderTopLeftRadius: 30, borderTopRightRadius: 30, marginTop: -30, backgroundColor: COLORS.white, paddingHorizontal: 24, paddingTop: 30 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", color: COLORS.navy, letterSpacing: -0.3 }}>
            {t("createAccount")}
          </Text>

          {error ? (
            <View style={{ marginTop: 12, backgroundColor: "#fef2f2", borderRadius: 10, padding: 12, borderWidth: 1, borderColor: "#fecaca" }}>
              <Text style={{ fontSize: 13, color: "#dc2626", fontWeight: "600" }}>{error}</Text>
            </View>
          ) : null}

          {/* Full Name */}
          <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 20, marginBottom: 6 }}>{t("fullName")}</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder={t("fullNamePlaceholder")}
            placeholderTextColor={COLORS.gray400}
            autoCapitalize="words"
            style={{
              borderWidth: 2, borderColor: fullName ? COLORS.orange : "#e5e7eb", borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: COLORS.navy,
              backgroundColor: fullName ? COLORS.orange50 : "#fafafa",
            }}
          />

          {/* Username */}
          <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 16, marginBottom: 6 }}>{t("username")}</Text>
          <TextInput
            value={username}
            onChangeText={(text) => setUsername(text.replace(/\s/g, ""))}
            placeholder={t("usernamePlaceholder")}
            placeholderTextColor={COLORS.gray400}
            autoCapitalize="none"
            autoCorrect={false}
            style={{
              borderWidth: 2, borderColor: username ? COLORS.orange : "#e5e7eb", borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: COLORS.navy,
              backgroundColor: username ? COLORS.orange50 : "#fafafa",
            }}
          />

          {/* Password */}
          <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 16, marginBottom: 6 }}>{t("password")}</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder={t("passwordPlaceholder")}
            placeholderTextColor={COLORS.gray400}
            secureTextEntry
            style={{
              borderWidth: 2, borderColor: password ? COLORS.orange : "#e5e7eb", borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: COLORS.navy,
              backgroundColor: password ? COLORS.orange50 : "#fafafa",
            }}
          />

          {/* Confirm Password */}
          <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 16, marginBottom: 6 }}>{t("confirmPassword")}</Text>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder={t("passwordPlaceholder")}
            placeholderTextColor={COLORS.gray400}
            secureTextEntry
            style={{
              borderWidth: 2,
              borderColor: confirmPassword
                ? confirmPassword === password ? "#22c55e" : "#ef4444"
                : "#e5e7eb",
              borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: COLORS.navy,
              backgroundColor: confirmPassword ? (confirmPassword === password ? "#f0fdf4" : "#fef2f2") : "#fafafa",
            }}
          />

          {/* School Selector */}
          <Text style={{ fontSize: 14, fontWeight: "600", color: COLORS.navy, marginTop: 16, marginBottom: 6 }}>{t("selectSchool")}</Text>
          <TouchableOpacity
            onPress={() => setShowSchoolPicker(true)}
            style={{
              borderWidth: 2, borderColor: selectedSchool ? COLORS.orange : "#e5e7eb", borderRadius: 12,
              paddingHorizontal: 16, paddingVertical: 14,
              backgroundColor: selectedSchool ? COLORS.orange50 : "#fafafa",
              flexDirection: "row", alignItems: "center", justifyContent: "space-between",
            }}
          >
            <Text style={{ fontSize: 16, color: selectedSchool ? COLORS.navy : COLORS.gray400, flex: 1 }}>
              {selectedSchool ? selectedSchool.name : t("selectSchool")}
            </Text>
            <Ionicons name="chevron-down" size={20} color={COLORS.gray400} />
          </TouchableOpacity>

          {/* Submit Button */}
          <PressableScale
            onPress={handleSubmit}
            disabled={isSubmitting}
            style={{
              marginTop: 24, backgroundColor: isSubmitting ? COLORS.gray400 : COLORS.orange,
              borderRadius: 14, paddingVertical: 16, alignItems: "center",
              flexDirection: "row", justifyContent: "center", gap: 8,
              shadowColor: COLORS.orange, shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
            }}
          >
            {isSubmitting ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <>
                <Text style={{ fontSize: 18, fontWeight: "700", color: COLORS.white }}>{t("createAccount")}</Text>
                <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
              </>
            )}
          </PressableScale>

          {/* Login link */}
          <TouchableOpacity
            onPress={() => router.push("/login")}
            style={{ marginTop: 16, alignItems: "center", paddingVertical: 8 }}
          >
            <Text style={{ fontSize: 14, color: COLORS.gray500 }}>
              {t("alreadyAccount")}{" "}
              <Text style={{ color: COLORS.orange, fontWeight: "700" }}>{t("login")}</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ─────────── Main Onboarding Screen ─────────── */
export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { completeOnboarding, loginUser } = useUser();
  const { t } = useLanguage();

  const handleComplete = async (data: { fullName: string; username: string; password: string; schoolId: string }) => {
    const result = await signUp(data.username, data.password, data.fullName, data.schoolId);

    if (!result.success) {
      let errorMsg = result.error || "Erreur inconnue";
      if (result.error === "USERNAME_TAKEN") {
        errorMsg = t("errorUsernameTaken");
      }
      Alert.alert("Erreur", errorMsg);
      return;
    }

    if (result.userId) {
      await loginUser(result.userId);
    }
    await completeOnboarding();
    router.replace("/(tabs)");
  };

  const goToNext = () => {
    if (currentIndex < 2) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const slides = [
    { key: "1", component: <Slide1 /> },
    { key: "2", component: <Slide2 /> },
    { key: "3", component: <Slide3 onComplete={handleComplete} /> },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.white }}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => item.component}
        keyExtractor={(item) => item.key}
      />

      {/* Bottom controls - only for slides 0 and 1 */}
      {currentIndex < 2 && (
        <View
          style={{
            position: "absolute", bottom: 40, left: 30, right: 30,
            flexDirection: "row", justifyContent: "space-between", alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <View
                key={i}
                style={{
                  width: currentIndex === i ? 28 : 8, height: 8, borderRadius: 4,
                  backgroundColor: currentIndex === i ? COLORS.orange : COLORS.gray400,
                }}
              />
            ))}
          </View>

          <PressableScale
            onPress={goToNext}
            style={{
              width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.orange,
              justifyContent: "center", alignItems: "center",
              shadowColor: COLORS.orange, shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
            }}
          >
            <Ionicons name="arrow-forward" size={24} color={COLORS.white} />
          </PressableScale>
        </View>
      )}
    </View>
  );
}
