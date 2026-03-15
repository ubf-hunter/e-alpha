import { Redirect } from "expo-router";
import { useUser } from "../src/contexts/UserContext";

export default function Index() {
  const { onboarded } = useUser();

  if (onboarded) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/onboarding" />;
}
