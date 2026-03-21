import { supabase } from "../lib/supabase";

export interface CourseWithProgress {
  id: string;
  title: string;
  icon: string;
  color: string;
  total_chapters: number;
  completedLessons: number;
  totalLessons: number;
  progress: number;
}

export interface ChapterWithLessons {
  id: string;
  course_id: string;
  title: string;
  position: number;
  total_lessons: number;
  lessons: LessonWithProgress[];
  lessonsCompleted: number;
}

export interface LessonWithProgress {
  id: string;
  chapter_id: string;
  title: string;
  content_type: string;
  position: number;
  completed: boolean;
}

export interface LessonContent {
  title: string;
  chapter: string;
  course: string;
  content: string[];
}

// Fetch all courses with user progress
export async function fetchCourses(deviceId: string): Promise<CourseWithProgress[]> {
  const { data: courses, error: coursesErr } = await supabase
    .from("courses")
    .select("*")
    .order("position");

  if (coursesErr || !courses) return [];

  // Get all user progress
  const { data: progress } = await supabase
    .from("user_progress")
    .select("lesson_id, completed")
    .eq("device_id", deviceId)
    .eq("completed", true);

  const completedLessonIds = new Set((progress || []).map((p) => p.lesson_id));

  // Get all lessons grouped by course
  const { data: lessons } = await supabase
    .from("lessons")
    .select("id, chapter_id, chapters!inner(course_id)");

  const courseLessonCounts: Record<string, { total: number; completed: number }> = {};

  for (const course of courses) {
    courseLessonCounts[course.id] = { total: 0, completed: 0 };
  }

  if (lessons) {
    for (const lesson of lessons) {
      const courseId = (lesson as any).chapters?.course_id;
      if (courseId && courseLessonCounts[courseId]) {
        courseLessonCounts[courseId].total++;
        if (completedLessonIds.has(lesson.id)) {
          courseLessonCounts[courseId].completed++;
        }
      }
    }
  }

  return courses.map((c) => ({
    id: c.id,
    title: c.title,
    icon: c.icon,
    color: c.color,
    total_chapters: c.total_chapters,
    completedLessons: courseLessonCounts[c.id]?.completed || 0,
    totalLessons: courseLessonCounts[c.id]?.total || 0,
    progress:
      courseLessonCounts[c.id]?.total > 0
        ? Math.round(
            (courseLessonCounts[c.id].completed / courseLessonCounts[c.id].total) * 100
          )
        : 0,
  }));
}

// Fetch chapters with lessons for a course
export async function fetchCourseDetail(
  courseId: string,
  deviceId: string
): Promise<{ course: { name: string; icon: string; color: string }; chapters: ChapterWithLessons[] } | null> {
  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("id", courseId)
    .single();

  if (!course) return null;

  const { data: chapters } = await supabase
    .from("chapters")
    .select("*")
    .eq("course_id", courseId)
    .order("position");

  if (!chapters) return null;

  const { data: lessons } = await supabase
    .from("lessons")
    .select("*")
    .in(
      "chapter_id",
      chapters.map((ch) => ch.id)
    )
    .order("position");

  const { data: progress } = await supabase
    .from("user_progress")
    .select("lesson_id, completed")
    .eq("device_id", deviceId)
    .eq("completed", true);

  const completedIds = new Set((progress || []).map((p) => p.lesson_id));

  const chaptersWithLessons: ChapterWithLessons[] = chapters.map((ch) => {
    const chLessons = (lessons || [])
      .filter((l) => l.chapter_id === ch.id)
      .map((l) => ({
        ...l,
        completed: completedIds.has(l.id),
      }));

    return {
      ...ch,
      lessons: chLessons,
      lessonsCompleted: chLessons.filter((l) => l.completed).length,
    };
  });

  return {
    course: { name: course.title, icon: course.icon, color: course.color },
    chapters: chaptersWithLessons,
  };
}

// Fetch lesson content
export async function fetchLessonContent(lessonId: string): Promise<LessonContent | null> {
  const { data: lesson } = await supabase
    .from("lessons")
    .select("*, chapters!inner(title, course_id, courses!inner(title))")
    .eq("id", lessonId)
    .single();

  if (!lesson) return null;

  const { data: contents } = await supabase
    .from("lesson_contents")
    .select("paragraph")
    .eq("lesson_id", lessonId)
    .order("position");

  return {
    title: lesson.title,
    chapter: (lesson as any).chapters?.title || "",
    course: (lesson as any).chapters?.courses?.title || "",
    content: contents?.map((c) => c.paragraph) || [],
  };
}

// Fetch the user's current/most recent course with progress
export interface CurrentCourseData {
  courseId: string;
  courseTitle: string;
  courseIcon: string;
  courseColor: string;
  chapterTitle: string;
  lessonTitle: string;
  completedLessons: number;
  totalLessons: number;
}

export async function fetchCurrentCourse(deviceId: string): Promise<CurrentCourseData | null> {
  // 1. Find the most recently completed lesson
  const { data: recentProgress } = await supabase
    .from("user_progress")
    .select("lesson_id, completed_at")
    .eq("device_id", deviceId)
    .eq("completed", true)
    .order("completed_at", { ascending: false })
    .limit(1);

  if (!recentProgress || recentProgress.length === 0) return null;

  // 2. Get the lesson's chapter and course info
  const { data: lessonData } = await supabase
    .from("lessons")
    .select("id, title, chapter_id, position, chapters!inner(id, title, course_id, position, courses!inner(id, title, icon, color))")
    .eq("id", recentProgress[0].lesson_id)
    .single();

  if (!lessonData) return null;

  const chapter = (lessonData as any).chapters;
  const course = chapter?.courses;
  if (!course) return null;

  // 3. Get all lessons in this course to compute progress
  const { data: allChapters } = await supabase
    .from("chapters")
    .select("id")
    .eq("course_id", course.id);

  const chapterIds = (allChapters || []).map((ch: any) => ch.id);

  const { data: allLessons } = await supabase
    .from("lessons")
    .select("id, title, chapter_id, position")
    .in("chapter_id", chapterIds)
    .order("position");

  const { data: userProgress } = await supabase
    .from("user_progress")
    .select("lesson_id")
    .eq("device_id", deviceId)
    .eq("completed", true);

  const completedIds = new Set((userProgress || []).map((p: any) => p.lesson_id));
  const totalLessons = allLessons?.length || 0;
  const completedLessons = (allLessons || []).filter((l: any) => completedIds.has(l.id)).length;

  // 4. Find the next uncompleted lesson (current lesson to continue)
  // Sort by chapter position then lesson position
  const { data: chaptersOrdered } = await supabase
    .from("chapters")
    .select("id, title, position")
    .eq("course_id", course.id)
    .order("position");

  let nextLesson: { title: string; chapterTitle: string } | null = null;

  for (const ch of chaptersOrdered || []) {
    const chLessons = (allLessons || [])
      .filter((l: any) => l.chapter_id === ch.id)
      .sort((a: any, b: any) => a.position - b.position);

    for (const l of chLessons) {
      if (!completedIds.has(l.id)) {
        nextLesson = { title: l.title, chapterTitle: ch.title };
        break;
      }
    }
    if (nextLesson) break;
  }

  // If all lessons completed, show the last one
  if (!nextLesson) {
    nextLesson = { title: lessonData.title, chapterTitle: chapter.title };
  }

  return {
    courseId: course.id,
    courseTitle: course.title,
    courseIcon: course.icon,
    courseColor: course.color,
    chapterTitle: nextLesson.chapterTitle,
    lessonTitle: nextLesson.title,
    completedLessons,
    totalLessons,
  };
}

// Mark a lesson as completed
export async function markLessonComplete(deviceId: string, lessonId: string) {
  const { error } = await supabase.from("user_progress").upsert(
    {
      device_id: deviceId,
      lesson_id: lessonId,
      completed: true,
      completed_at: new Date().toISOString(),
    },
    { onConflict: "device_id,lesson_id" }
  );

  return !error;
}
