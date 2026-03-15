import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface UserState {
  deviceId: string;
  displayName: string;
  totalPoints: number;
  currentStreak: number;
  level: string;
  levelProgress: number;
  onboarded: boolean;
}

interface UserContextType extends UserState {
  setDisplayName: (name: string) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  addPoints: (points: number) => Promise<void>;
}

const defaultState: UserState = {
  deviceId: "",
  displayName: "",
  totalPoints: 2500,
  currentStreak: 12,
  level: "Préparationnaire",
  levelProgress: 65,
  onboarded: false,
};

const UserContext = createContext<UserContextType>({
  ...defaultState,
  setDisplayName: async () => {},
  completeOnboarding: async () => {},
  addPoints: async () => {},
});

function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>(defaultState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const stored = await AsyncStorage.getItem("alpha_user");
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        const newUser: UserState = {
          ...defaultState,
          deviceId: generateUUID(),
        };
        await AsyncStorage.setItem("alpha_user", JSON.stringify(newUser));
        setUser(newUser);
      }
    } catch (error) {
      console.error("Failed to load user:", error);
    } finally {
      setLoading(false);
    }
  }

  async function saveUser(updated: UserState) {
    setUser(updated);
    await AsyncStorage.setItem("alpha_user", JSON.stringify(updated));
  }

  async function setDisplayName(name: string) {
    await saveUser({ ...user, displayName: name });
  }

  async function completeOnboarding() {
    await saveUser({ ...user, onboarded: true });
  }

  async function addPoints(points: number) {
    await saveUser({ ...user, totalPoints: user.totalPoints + points });
  }

  if (loading) {
    return null;
  }

  return (
    <UserContext.Provider
      value={{ ...user, setDisplayName, completeOnboarding, addPoints }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
