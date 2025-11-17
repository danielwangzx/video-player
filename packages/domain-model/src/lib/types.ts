export type LanguageLevel = 'foundation' | 'intermediate' | 'advanced';

export type UserRole = 'teacher' | 'student';

export interface Profile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  languageLevel: LanguageLevel;
  avatarUrl?: string;
  bio?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  languageLevel: LanguageLevel;
  tags: string[];
  teacherId: string;
  thumbnailUrl: string;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl: string;
  transcriptUrl?: string;
  order: number;
  durationMinutes: number;
  releaseDate: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  lessonId?: string;
  title: string;
  description: string;
  attachmentUrl?: string;
  dueDate: string;
}

export interface LessonComment {
  id: string;
  lessonId: string;
  authorId: string;
  content: string;
  createdAt: string;
  resolved: boolean;
  pinnedById?: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  profileId: string;
  status: 'active' | 'completed' | 'invited';
}

export interface ClassSession {
  id: string;
  courseId: string;
  lessonId?: string;
  startsAt: string;
  endsAt: string;
  mode: 'online' | 'in-person';
  location: string;
}

export interface CourseDetail extends Course {
  lessons: Lesson[];
  assignments: Assignment[];
  sessions: ClassSession[];
}

export interface DashboardSummary {
  courses: Course[];
  nextSession?: ClassSession;
  outstandingAssignments: Assignment[];
}
