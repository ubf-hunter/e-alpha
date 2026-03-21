-- ============================================
-- Alpha E-Learning - Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Drop existing tables if any (in reverse dependency order)
DROP VIEW IF EXISTS leaderboard;
DROP TABLE IF EXISTS challenge_completions CASCADE;
DROP TABLE IF EXISTS daily_challenges CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS exam_centers CASCADE;
DROP TABLE IF EXISTS correction_history CASCADE;
DROP TABLE IF EXISTS corrections CASCADE;
DROP TABLE IF EXISTS user_progress CASCADE;
DROP TABLE IF EXISTS lesson_contents CASCADE;
DROP TABLE IF EXISTS lessons CASCADE;
DROP TABLE IF EXISTS chapters CASCADE;
DROP TABLE IF EXISTS courses CASCADE;
DROP TABLE IF EXISTS user_profiles CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;
DROP TABLE IF EXISTS schools CASCADE;

-- 0. SCHOOLS
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('college', 'lycee')),
  city TEXT NOT NULL DEFAULT 'Yaounde',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1. COURSES
CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  total_chapters INTEGER NOT NULL DEFAULT 0,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. CHAPTERS
CREATE TABLE chapters (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  total_lessons INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. LESSONS
CREATE TABLE lessons (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'text' CHECK (content_type IN ('text', 'video', 'quiz')),
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. LESSON CONTENT (paragraphs of text)
CREATE TABLE lesson_contents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  paragraph TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- 5. USER PROFILES
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT UNIQUE NOT NULL,
  auth_id UUID,
  username TEXT UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  display_name TEXT NOT NULL DEFAULT '',
  school_id UUID REFERENCES schools(id),
  language TEXT NOT NULL DEFAULT 'fr' CHECK (language IN ('fr', 'en')),
  total_points INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  level TEXT NOT NULL DEFAULT 'Debutant',
  level_progress INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. USER PROGRESS (lesson completion)
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMPTZ,
  UNIQUE(device_id, lesson_id)
);

-- 7. CORRECTION HISTORY
CREATE TABLE correction_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  exam_title TEXT NOT NULL,
  score_obtained NUMERIC NOT NULL,
  score_total NUMERIC NOT NULL DEFAULT 20,
  appreciation TEXT NOT NULL DEFAULT '',
  pdf_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. EXAM CENTERS
CREATE TABLE exam_centers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  phone TEXT,
  capacity INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'actif' CHECK (status IN ('actif', 'inactif')),
  type TEXT NOT NULL DEFAULT 'principal',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. NOTIFICATIONS
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT,
  icon TEXT NOT NULL DEFAULT 'notifications',
  icon_color TEXT NOT NULL DEFAULT '#3b82f6',
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. DAILY CHALLENGES
CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL UNIQUE,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  challenge_type TEXT NOT NULL DEFAULT 'lessons' CHECK (challenge_type IN ('lessons', 'quizzes', 'any')),
  target_count INTEGER NOT NULL DEFAULT 3,
  reward_points INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 11. CHALLENGE COMPLETIONS
CREATE TABLE challenge_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  challenge_id UUID NOT NULL REFERENCES daily_challenges(id) ON DELETE CASCADE,
  current_count INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMPTZ,
  UNIQUE(device_id, challenge_id)
);

-- 12. LEADERBOARD VIEW
CREATE OR REPLACE VIEW leaderboard AS
SELECT
  device_id,
  display_name,
  total_points,
  level,
  RANK() OVER (ORDER BY total_points DESC) as rank
FROM user_profiles
WHERE display_name != ''
ORDER BY total_points DESC;

-- ============================================
-- Indexes
-- ============================================
CREATE INDEX idx_chapters_course ON chapters(course_id);
CREATE INDEX idx_lessons_chapter ON lessons(chapter_id);
CREATE INDEX idx_lesson_contents_lesson ON lesson_contents(lesson_id);
CREATE INDEX idx_user_progress_device ON user_progress(device_id);
CREATE INDEX idx_user_progress_lesson ON user_progress(lesson_id);
CREATE INDEX idx_correction_history_device ON correction_history(device_id);
CREATE INDEX idx_notifications_device ON notifications(device_id);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(date);
CREATE INDEX idx_challenge_completions_device ON challenge_completions(device_id);
CREATE INDEX idx_challenge_completions_challenge ON challenge_completions(challenge_id);

-- ============================================
-- Row Level Security (RLS)
-- ============================================
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE correction_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_centers ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Schools
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read_schools" ON schools FOR SELECT USING (true);
CREATE POLICY "insert_schools" ON schools FOR INSERT WITH CHECK (true);

-- Public read for course content
CREATE POLICY "read_courses" ON courses FOR SELECT USING (true);
CREATE POLICY "read_chapters" ON chapters FOR SELECT USING (true);
CREATE POLICY "read_lessons" ON lessons FOR SELECT USING (true);
CREATE POLICY "read_lesson_contents" ON lesson_contents FOR SELECT USING (true);
CREATE POLICY "read_exam_centers" ON exam_centers FOR SELECT USING (true);

-- User profiles: read all, insert/update any (no auth, device-based)
CREATE POLICY "read_profiles" ON user_profiles FOR SELECT USING (true);
CREATE POLICY "insert_profiles" ON user_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "update_profiles" ON user_profiles FOR UPDATE USING (true);

-- User progress
CREATE POLICY "read_progress" ON user_progress FOR SELECT USING (true);
CREATE POLICY "insert_progress" ON user_progress FOR INSERT WITH CHECK (true);
CREATE POLICY "update_progress" ON user_progress FOR UPDATE USING (true);

-- Correction history
CREATE POLICY "read_corrections" ON correction_history FOR SELECT USING (true);
CREATE POLICY "insert_corrections" ON correction_history FOR INSERT WITH CHECK (true);

-- Notifications
CREATE POLICY "read_notifications" ON notifications FOR SELECT USING (true);
CREATE POLICY "insert_notifications" ON notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "update_notifications" ON notifications FOR UPDATE USING (true);

-- Daily challenges
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read_daily_challenges" ON daily_challenges FOR SELECT USING (true);
CREATE POLICY "insert_daily_challenges" ON daily_challenges FOR INSERT WITH CHECK (true);

-- Challenge completions
ALTER TABLE challenge_completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read_challenge_completions" ON challenge_completions FOR SELECT USING (true);
CREATE POLICY "insert_challenge_completions" ON challenge_completions FOR INSERT WITH CHECK (true);
CREATE POLICY "update_challenge_completions" ON challenge_completions FOR UPDATE USING (true);
