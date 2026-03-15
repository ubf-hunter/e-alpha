export interface UserProfile {
  id: string;
  device_id: string;
  display_name: string;
  language: "fr" | "en";
  total_points: number;
  current_streak: number;
  level: string;
  level_progress: number;
  created_at: string;
  updated_at: string;
}
