-- ===================================
-- Alpha E-Learning - Supabase Schema
-- ===================================

-- Profiles (no auth, uses device-generated ID)
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT UNIQUE NOT NULL,
  display_name TEXT,
  language TEXT DEFAULT 'fr' CHECK (language IN ('fr', 'en')),
  avatar_url TEXT,
  total_points INT DEFAULT 0,
  current_streak INT DEFAULT 0,
  level TEXT DEFAULT 'Préparationnaire',
  level_progress INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Courses (seeded by admin)
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  total_chapters INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chapters
CREATE TABLE chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  position INT NOT NULL,
  total_lessons INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lessons
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content_type TEXT DEFAULT 'text' CHECK (content_type IN ('text', 'video', 'quiz')),
  position INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User progress tracking
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  UNIQUE(device_id, lesson_id)
);

-- AI Correction history
CREATE TABLE corrections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  exam_title TEXT,
  score_obtained DECIMAL,
  score_total DECIMAL,
  appreciation TEXT,
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily challenges
CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_date DATE NOT NULL UNIQUE,
  description TEXT NOT NULL,
  points_reward INT DEFAULT 50,
  target_count INT DEFAULT 3,
  subject TEXT
);

CREATE TABLE challenge_completions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT NOT NULL,
  challenge_id UUID NOT NULL REFERENCES daily_challenges(id),
  current_count INT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  UNIQUE(device_id, challenge_id)
);

-- Indexes
CREATE INDEX idx_user_progress_device ON user_progress(device_id);
CREATE INDEX idx_corrections_device ON corrections(device_id);
CREATE INDEX idx_chapters_course ON chapters(course_id);
CREATE INDEX idx_lessons_chapter ON lessons(chapter_id);

-- ===================================
-- Seed data for MVP
-- ===================================

-- Sample courses
INSERT INTO courses (title, icon, color) VALUES
  ('Mathématiques', 'calculator', '#3b82f6'),
  ('Physique', 'flash', '#ef4444'),
  ('Chimie', 'flask', '#22c55e'),
  ('Biologie', 'leaf', '#8b5cf6'),
  ('Français', 'book', '#f59e0b'),
  ('Anglais', 'globe', '#06b6d4');

-- Sample chapters for Maths
INSERT INTO chapters (course_id, title, position, total_lessons)
SELECT id, 'Chap 1 - Fonctions', 1, 10 FROM courses WHERE title = 'Mathématiques'
UNION ALL
SELECT id, 'Chap 2 - Dérivées', 2, 8 FROM courses WHERE title = 'Mathématiques'
UNION ALL
SELECT id, 'Chap 3 - Intégrales', 3, 12 FROM courses WHERE title = 'Mathématiques'
UNION ALL
SELECT id, 'Chap 12 - Suite Numériques', 12, 50 FROM courses WHERE title = 'Mathématiques';

-- Sample daily challenge
INSERT INTO daily_challenges (challenge_date, description, points_reward, target_count, subject) VALUES
  (CURRENT_DATE, 'Complete 3 exercices de physique', 50, 3, 'Physique');
