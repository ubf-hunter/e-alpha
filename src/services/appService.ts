import { supabase } from "../lib/supabase";

// Fetch correction history for a device
export async function fetchCorrectionHistory(deviceId: string) {
  const { data, error } = await supabase
    .from("correction_history")
    .select("*")
    .eq("device_id", deviceId)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data;
}

// Save a correction result
export async function saveCorrectionHistory(deviceId: string, entry: {
  exam_title: string;
  score_obtained: number;
  score_total: number;
  appreciation: string;
  pdf_url?: string;
}) {
  const { error } = await supabase.from("correction_history").insert({
    device_id: deviceId,
    ...entry,
  });

  return !error;
}

// Fetch exam centers
export async function fetchExamCenters() {
  const { data, error } = await supabase
    .from("exam_centers")
    .select("*")
    .eq("status", "actif")
    .order("name");

  if (error || !data) return [];
  return data;
}

// Fetch notifications
export async function fetchNotifications(deviceId: string) {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .or(`device_id.eq.${deviceId},device_id.is.null`)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error || !data) return [];
  return data;
}

// ============================================
// DAILY CHALLENGES
// ============================================

export interface DailyChallengeData {
  id: string;
  descriptionFr: string;
  descriptionEn: string;
  challengeType: string;
  targetCount: number;
  rewardPoints: number;
  currentCount: number;
  completed: boolean;
}

// Fetch today's daily challenge with user progress
export async function fetchDailyChallenge(deviceId: string): Promise<DailyChallengeData | null> {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const { data: challenge, error } = await supabase
    .from("daily_challenges")
    .select("*")
    .eq("date", today)
    .single();

  if (error || !challenge) return null;

  // Get or create user completion record
  let { data: completion } = await supabase
    .from("challenge_completions")
    .select("*")
    .eq("device_id", deviceId)
    .eq("challenge_id", challenge.id)
    .single();

  if (!completion) {
    // Create a new completion record
    const { data: newCompletion } = await supabase
      .from("challenge_completions")
      .insert({
        device_id: deviceId,
        challenge_id: challenge.id,
        current_count: 0,
        completed: false,
      })
      .select()
      .single();

    completion = newCompletion;
  }

  return {
    id: challenge.id,
    descriptionFr: challenge.description_fr,
    descriptionEn: challenge.description_en,
    challengeType: challenge.challenge_type,
    targetCount: challenge.target_count,
    rewardPoints: challenge.reward_points,
    currentCount: completion?.current_count || 0,
    completed: completion?.completed || false,
  };
}

// Update challenge progress (increment current_count)
export async function updateChallengeProgress(
  deviceId: string,
  challengeId: string,
  increment: number = 1
): Promise<boolean> {
  // Get current state
  const { data: completion } = await supabase
    .from("challenge_completions")
    .select("*")
    .eq("device_id", deviceId)
    .eq("challenge_id", challengeId)
    .single();

  if (!completion) return false;

  // Get target count
  const { data: challenge } = await supabase
    .from("daily_challenges")
    .select("target_count, reward_points")
    .eq("id", challengeId)
    .single();

  if (!challenge) return false;

  const newCount = completion.current_count + increment;
  const isCompleted = newCount >= challenge.target_count;

  const { error } = await supabase
    .from("challenge_completions")
    .update({
      current_count: newCount,
      completed: isCompleted,
      completed_at: isCompleted ? new Date().toISOString() : null,
    })
    .eq("device_id", deviceId)
    .eq("challenge_id", challengeId);

  return !error;
}

// ============================================
// WEEKLY ACTIVITY
// ============================================

export interface WeeklyActivityData {
  days: string[];
  activity: number[];
}

// Fetch lesson completions for the last 7 days
export async function fetchWeeklyActivity(deviceId: string): Promise<WeeklyActivityData> {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const { data: completions } = await supabase
    .from("user_progress")
    .select("completed_at")
    .eq("device_id", deviceId)
    .eq("completed", true)
    .gte("completed_at", sevenDaysAgo.toISOString());

  // Build a map of day -> count
  const dayLabels = ["D", "L", "M", "M", "J", "V", "S"]; // Sun-Sat in French
  const activity: number[] = [0, 0, 0, 0, 0, 0, 0];
  const days: string[] = [];

  // Build the last 7 days (from 6 days ago to today)
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - 6 + i);
    d.setHours(0, 0, 0, 0);
    days.push(dayLabels[d.getDay()]);
  }

  // Count completions per day
  if (completions) {
    for (const c of completions) {
      if (!c.completed_at) continue;
      const completedDate = new Date(c.completed_at);
      completedDate.setHours(0, 0, 0, 0);

      const diffDays = Math.floor(
        (completedDate.getTime() - sevenDaysAgo.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays >= 0 && diffDays < 7) {
        activity[diffDays]++;
      }
    }
  }

  return { days, activity };
}

// Mark notification as read
export async function markNotificationRead(notificationId: string) {
  const { error } = await supabase
    .from("notifications")
    .update({ read: true })
    .eq("id", notificationId);

  return !error;
}
