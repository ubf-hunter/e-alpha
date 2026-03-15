import React, { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  TouchableOpacity,
  TextInput,
  Image,
  ViewToken,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../src/constants/theme";
import { useUser } from "../src/contexts/UserContext";
import { useLanguage } from "../src/contexts/LanguageContext";

const { width, height } = Dimensions.get("window");

function Slide1() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <View style={{ width, flex: 1 }}>
      {/* Hero image area with pattern */}
      <View
        style={{
          height: height * 0.55,
          backgroundColor: COLORS.navy,
          overflow: "hidden",
        }}
      >
        {/* Orange cross pattern background */}
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          {/* Pattern shapes */}
          <View
            style={{
              position: "absolute",
              top: 40,
              left: 20,
              width: 80,
              height: 80,
              backgroundColor: COLORS.orange,
              borderRadius: 20,
            }}
          />
          <View
            style={{
              position: "absolute",
              top: 80,
              right: 40,
              width: 100,
              height: 100,
              backgroundColor: COLORS.orange,
              borderRadius: 25,
            }}
          />
          <View
            style={{
              position: "absolute",
              top: 200,
              left: 60,
              width: 60,
              height: 60,
              backgroundColor: COLORS.orange,
              borderRadius: 15,
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: 60,
              right: 20,
              width: 90,
              height: 90,
              backgroundColor: COLORS.orange,
              borderRadius: 22,
            }}
          />
          <View
            style={{
              position: "absolute",
              bottom: 100,
              left: 30,
              width: 70,
              height: 70,
              backgroundColor: COLORS.orange,
              borderRadius: 18,
            }}
          />
          {/* Center icon */}
          <Ionicons name="school" size={120} color={COLORS.white} />
        </View>
      </View>

      {/* White card bottom */}
      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.white,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -30,
          paddingHorizontal: 30,
          paddingTop: 30,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "800",
            color: COLORS.navy,
          }}
        >
          Alpha
        </Text>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
            color: COLORS.navy,
            marginTop: 8,
          }}
        >
          {t("welcome")}
        </Text>
        <Text
          style={{
            fontSize: 18,
            color: COLORS.navy,
            marginTop: 2,
          }}
        >
          {t("selectLanguage")}
        </Text>

        {/* Language buttons */}
        <View style={{ marginTop: 24, gap: 12 }}>
          <TouchableOpacity
            onPress={() => setLanguage("en")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: language === "en" ? COLORS.orange : "#d1d5db",
              backgroundColor: language === "en" ? COLORS.orange50 : "transparent",
            }}
          >
            <View
              style={{
                width: 32,
                height: 22,
                borderRadius: 4,
                backgroundColor: "#012169",
                marginRight: 12,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 10, fontWeight: "700", color: "#fff" }}>EN</Text>
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: COLORS.navy,
              }}
            >
              English
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setLanguage("fr")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 14,
              paddingHorizontal: 20,
              borderRadius: 12,
              borderWidth: 2,
              borderColor: language === "fr" ? COLORS.orange : "#d1d5db",
              backgroundColor: language === "fr" ? COLORS.orange50 : "transparent",
            }}
          >
            <View
              style={{
                width: 32,
                height: 22,
                borderRadius: 4,
                backgroundColor: "#002395",
                marginRight: 12,
                flexDirection: "row",
                overflow: "hidden",
              }}
            >
              <View style={{ flex: 1, backgroundColor: "#002395" }} />
              <View style={{ flex: 1, backgroundColor: "#ffffff" }} />
              <View style={{ flex: 1, backgroundColor: "#ED2939" }} />
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: COLORS.navy,
              }}
            >
              Français
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function Slide2() {
  const { t } = useLanguage();

  return (
    <View style={{ width, flex: 1 }}>
      <View
        style={{
          height: height * 0.55,
          backgroundColor: COLORS.navy,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Feature icons */}
        <View style={{ alignItems: "center", gap: 20 }}>
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: COLORS.orange,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="book" size={40} color={COLORS.white} />
          </View>
          <View style={{ flexDirection: "row", gap: 20 }}>
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: COLORS.orange600,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons name="checkmark-done" size={30} color={COLORS.white} />
            </View>
            <View
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: COLORS.orange600,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons name="trophy" size={30} color={COLORS.white} />
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.white,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -30,
          paddingHorizontal: 30,
          paddingTop: 40,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "800",
            color: COLORS.navy,
          }}
        >
          {t("discoverApp")}
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: COLORS.gray500,
            marginTop: 16,
            lineHeight: 24,
          }}
        >
          {t("discoverDesc")}
        </Text>
      </View>
    </View>
  );
}

function Slide3({ onComplete }: { onComplete: (name: string) => void }) {
  const [name, setName] = useState("");
  const { t } = useLanguage();

  return (
    <KeyboardAvoidingView
      style={{ width, flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View
        style={{
          height: height * 0.55,
          backgroundColor: COLORS.navy,
          justifyContent: "center",
          alignItems: "center",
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
          }}
        >
          <Ionicons name="person" size={50} color={COLORS.white} />
        </View>
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: COLORS.white,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          marginTop: -30,
          paddingHorizontal: 30,
          paddingTop: 40,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "800",
            color: COLORS.navy,
          }}
        >
          {t("whatsYourName")}
        </Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={t("namePlaceholder")}
          placeholderTextColor={COLORS.gray400}
          style={{
            marginTop: 24,
            borderWidth: 2,
            borderColor: name ? COLORS.orange : "#d1d5db",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
            color: COLORS.navy,
          }}
          autoCapitalize="words"
        />

        <TouchableOpacity
          onPress={() => name.trim() && onComplete(name.trim())}
          disabled={!name.trim()}
          style={{
            marginTop: 24,
            backgroundColor: name.trim() ? COLORS.orange : COLORS.gray400,
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: COLORS.white,
            }}
          >
            {t("start")}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { setDisplayName, completeOnboarding } = useUser();
  const { t } = useLanguage();

  const handleComplete = async (name: string) => {
    await setDisplayName(name);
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

      {/* Bottom controls */}
      <View
        style={{
          position: "absolute",
          bottom: 40,
          left: 30,
          right: 30,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Dots */}
        <View style={{ flexDirection: "row", gap: 8 }}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={{
                width: currentIndex === i ? 24 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor:
                  currentIndex === i ? COLORS.navy : COLORS.gray400,
              }}
            />
          ))}
        </View>

        {/* Next button */}
        {currentIndex < 2 && (
          <TouchableOpacity
            onPress={goToNext}
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: COLORS.orange,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons name="arrow-forward" size={24} color={COLORS.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
