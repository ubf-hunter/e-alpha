import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { UserProvider } from "../src/contexts/UserContext";
import { LanguageProvider } from "../src/contexts/LanguageContext";
import "../global.css";

export default function RootLayout() {
  return (
    <LanguageProvider>
      <UserProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen
            name="onboarding"
            options={{ animation: "fade" }}
          />
          <Stack.Screen
            name="login"
            options={{ animation: "fade" }}
          />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="course/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="lesson/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="notifications"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="settings"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="history"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="centres"
            options={{ animation: "slide_from_right" }}
          />
        </Stack>
      </UserProvider>
    </LanguageProvider>
  );
}
