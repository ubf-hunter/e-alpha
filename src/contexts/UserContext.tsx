import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { upsertUserProfile, fetchUserProfile, addPointsToUser } from "../services/userService";
import { getSession, signOut as authSignOut } from "../services/authService";

interface UserState {
  deviceId: string;
  authId: string;
  username: string;
  fullName: string;
  displayName: string;
  schoolId: string;
  schoolName: string;
  totalPoints: number;
  currentStreak: number;
  level: string;
  levelProgress: number;
  onboarded: boolean;
  authenticated: boolean;
}

interface UserContextType extends UserState {
  setDisplayName: (name: string) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  addPoints: (points: number) => Promise<void>;
  refreshFromSupabase: () => Promise<void>;
  loginUser: (userId: string) => Promise<void>;
  logout: () => Promise<void>;
}

const defaultState: UserState = {
  deviceId: "",
  authId: "",
  username: "",
  fullName: "",
  displayName: "",
  schoolId: "",
  schoolName: "",
  totalPoints: 0,
  currentStreak: 0,
  level: "Debutant",
  levelProgress: 0,
  onboarded: false,
  authenticated: false,
};

const UserContext = createContext<UserContextType>({
  ...defaultState,
  setDisplayName: async () => {},
  completeOnboarding: async () => {},
  addPoints: async () => {},
  refreshFromSupabase: async () => {},
  loginUser: async () => {},
  logout: async () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>(defaultState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      // 1. Check for existing Supabase Auth session
      const session = await getSession();

      // 2. Load local state
      const stored = await AsyncStorage.getItem("alpha_user");
      let localUser: UserState = stored ? JSON.parse(stored) : { ...defaultState };

      if (session?.user) {
        // User is authenticated via Supabase Auth
        const userId = session.user.id;
        localUser.deviceId = userId;
        localUser.authId = userId;
        localUser.authenticated = true;

        // Fetch profile from Supabase
        const remote = await fetchUserProfile(userId);
        if (remote) {
          localUser = {
            ...localUser,
            displayName: remote.display_name || localUser.displayName,
            fullName: (remote as any).full_name || localUser.fullName,
            username: (remote as any).username || localUser.username,
            schoolId: (remote as any).school_id || localUser.schoolId,
            totalPoints: remote.total_points ?? localUser.totalPoints,
            currentStreak: remote.current_streak ?? localUser.currentStreak,
            level: remote.level || localUser.level,
            levelProgress: remote.level_progress ?? localUser.levelProgress,
            onboarded: true,
          };
        }
      } else {
        // No session - user needs to login or register
        localUser.authenticated = false;
      }

      setUser(localUser);
      await AsyncStorage.setItem("alpha_user", JSON.stringify(localUser));
    } catch (error) {
      console.error("Failed to load user:", error);
    } finally {
      setLoading(false);
    }
  }

  async function saveUser(updated: UserState) {
    setUser(updated);
    await AsyncStorage.setItem("alpha_user", JSON.stringify(updated));
    // Sync to Supabase
    if (updated.deviceId) {
      await upsertUserProfile(updated.deviceId, {
        display_name: updated.displayName,
        total_points: updated.totalPoints,
        current_streak: updated.currentStreak,
        level: updated.level,
        level_progress: updated.levelProgress,
      });
    }
  }

  async function setDisplayName(name: string) {
    await saveUser({ ...user, displayName: name });
  }

  async function completeOnboarding() {
    await saveUser({ ...user, onboarded: true });
  }

  async function addPoints(points: number) {
    if (user.deviceId) {
      await addPointsToUser(user.deviceId, points);
      await refreshFromSupabase();
    } else {
      await saveUser({ ...user, totalPoints: user.totalPoints + points });
    }
  }

  async function refreshFromSupabase() {
    if (!user.deviceId) return;
    const remote = await fetchUserProfile(user.deviceId);
    if (remote) {
      const synced: UserState = {
        ...user,
        displayName: remote.display_name || user.displayName,
        fullName: (remote as any).full_name || user.fullName,
        username: (remote as any).username || user.username,
        totalPoints: remote.total_points ?? user.totalPoints,
        currentStreak: remote.current_streak ?? user.currentStreak,
        level: remote.level || user.level,
        levelProgress: remote.level_progress ?? user.levelProgress,
      };
      setUser(synced);
      await AsyncStorage.setItem("alpha_user", JSON.stringify(synced));
    }
  }

  async function loginUser(userId: string) {
    const remote = await fetchUserProfile(userId);
    const updated: UserState = {
      ...defaultState,
      deviceId: userId,
      authId: userId,
      authenticated: true,
      onboarded: true,
      displayName: remote?.display_name || "",
      fullName: (remote as any)?.full_name || "",
      username: (remote as any)?.username || "",
      schoolId: (remote as any)?.school_id || "",
      totalPoints: remote?.total_points ?? 0,
      currentStreak: remote?.current_streak ?? 0,
      level: remote?.level || "Debutant",
      levelProgress: remote?.level_progress ?? 0,
    };
    setUser(updated);
    await AsyncStorage.setItem("alpha_user", JSON.stringify(updated));
  }

  async function logout() {
    await authSignOut();
    await AsyncStorage.removeItem("alpha_user");
    setUser({ ...defaultState });
  }

  if (loading) {
    return null;
  }

  return (
    <UserContext.Provider
      value={{
        ...user,
        setDisplayName,
        completeOnboarding,
        addPoints,
        refreshFromSupabase,
        loginUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
