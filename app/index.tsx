import { Redirect } from "expo-router";
import { useUser } from "../src/contexts/UserContext";

export default function Index() {
  const { onboarded, authenticated } = useUser();

  // Authenticated user → main app
  if (authenticated) {
    return <Redirect href="/(tabs)" />;
  }

  // Was onboarded before but no session (logged out / reinstalled) → login
  if (onboarded) {
    return <Redirect href="/login" />;
  }

  // First time → onboarding (registration)
  return <Redirect href="/onboarding" />;
}
