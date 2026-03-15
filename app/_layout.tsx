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
          <Stack.Screen name="(tabs)" />
        </Stack>
      </UserProvider>
    </LanguageProvider>
  );
}
