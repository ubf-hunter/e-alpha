import { supabase } from "../lib/supabase";

export interface LeaderboardEntry {
  device_id: string;
  display_name: string;
  total_points: number;
  level: string;
  rank: number;
}

// Upsert user profile in Supabase
export async function upsertUserProfile(deviceId: string, data: {
  display_name?: string;
  total_points?: number;
  current_streak?: number;
  level?: string;
  level_progress?: number;
  language?: string;
}) {
  const { error } = await supabase
    .from("user_profiles")
    .upsert(
      {
        device_id: deviceId,
        ...data,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "device_id" }
    );

  return !error;
}

// Fetch user profile from Supabase
export async function fetchUserProfile(deviceId: string) {
  const { data, error } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("device_id", deviceId)
    .single();

  if (error || !data) return null;
  return data;
}

// Fetch leaderboard
export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  const { data, error } = await supabase
    .from("leaderboard")
    .select("*")
    .limit(20);

  if (error || !data) return [];
  return data as LeaderboardEntry[];
}

// Add points to user
export async function addPointsToUser(deviceId: string, points: number) {
  const profile = await fetchUserProfile(deviceId);
  if (!profile) return false;

  const newPoints = (profile.total_points || 0) + points;

  // Calculate level based on points
  let level = "Debutant";
  let levelProgress = 0;

  if (newPoints >= 5000) {
    level = "Expert";
    levelProgress = Math.min(100, ((newPoints - 5000) / 2000) * 100);
  } else if (newPoints >= 3000) {
    level = "Avance";
    levelProgress = ((newPoints - 3000) / 2000) * 100;
  } else if (newPoints >= 1500) {
    level = "Intermediaire";
    levelProgress = ((newPoints - 1500) / 1500) * 100;
  } else if (newPoints >= 500) {
    level = "Preparationnaire";
    levelProgress = ((newPoints - 500) / 1000) * 100;
  } else {
    level = "Debutant";
    levelProgress = (newPoints / 500) * 100;
  }

  return upsertUserProfile(deviceId, {
    total_points: newPoints,
    level,
    level_progress: Math.round(levelProgress),
  });
}
