export interface Course {
  id: string;
  title: string;
  icon: string;
  color: string;
  total_chapters: number;
}

export interface Chapter {
  id: string;
  course_id: string;
  title: string;
  position: number;
  total_lessons: number;
}

export interface Lesson {
  id: string;
  chapter_id: string;
  title: string;
  content_type: "text" | "video" | "quiz";
  position: number;
}

export interface UserProgress {
  id: string;
  device_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at: string | null;
}
