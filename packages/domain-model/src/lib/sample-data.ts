import type {
  Assignment,
  ClassSession,
  Course,
  CourseDetail,
  DashboardSummary,
  Enrollment,
  Lesson,
  LessonComment,
  Profile,
} from './types';

const now = new Date();

const daysFromNow = (days: number, hours = 0) => {
  const clone = new Date(now);
  clone.setDate(clone.getDate() + days);
  clone.setHours(hours, 0, 0, 0);
  return clone.toISOString();
};

export const sampleProfiles: Profile[] = [
  {
    id: 'teacher-1',
    email: 'amelia.lawson@example.com',
    fullName: 'Amelia Lawson',
    role: 'teacher',
    languageLevel: 'advanced',
    avatarUrl: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200',
    bio: 'TESOL certified teacher with 10 years of experience helping newcomers succeed in Australia.',
  },
  {
    id: 'student-1',
    email: 'haruto.tanaka@example.com',
    fullName: 'Haruto Tanaka',
    role: 'student',
    languageLevel: 'intermediate',
    avatarUrl: 'https://images.unsplash.com/photo-1544723795-432537f3b5c7?w=200',
  },
  {
    id: 'student-2',
    email: 'elena.garcia@example.com',
    fullName: 'Elena Garcia',
    role: 'student',
    languageLevel: 'foundation',
    avatarUrl: 'https://images.unsplash.com/photo-1545775666-5bb0c7c9c4d9?w=200',
  },
];

export const sampleCourses: Course[] = [
  {
    id: 'course-communications',
    title: 'Workplace English & Communication',
    description: 'Learn the essential patterns for email writing, meetings and presentations in Australian workplaces.',
    languageLevel: 'intermediate',
    tags: ['communication', 'workplace', 'speaking'],
    teacherId: 'teacher-1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
    durationMinutes: 520,
    createdAt: daysFromNow(-30),
    updatedAt: daysFromNow(-2),
  },
  {
    id: 'course-life-admin',
    title: 'Australian Life Admin Essentials',
    description: 'Step-by-step lessons that show how to interact with banks, health services and public agencies.',
    languageLevel: 'foundation',
    tags: ['settlement', 'listening', 'reading'],
    teacherId: 'teacher-1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800',
    durationMinutes: 390,
    createdAt: daysFromNow(-15),
    updatedAt: daysFromNow(-1),
  },
];

export const sampleLessons: Lesson[] = [
  {
    id: 'lesson-email-etiquette',
    courseId: 'course-communications',
    title: 'Email Structure & Tone',
    description: 'How to write clear action-oriented emails with culturally appropriate tone.',
    videoUrl: 'https://cdn.example.com/videos/email-structure.mp4',
    transcriptUrl: 'https://cdn.example.com/transcripts/email-structure.pdf',
    order: 1,
    durationMinutes: 22,
    releaseDate: daysFromNow(-10),
  },
  {
    id: 'lesson-meeting-language',
    courseId: 'course-communications',
    title: 'Leading and following meetings',
    description: 'Strategies to make contributions in meetings and express disagreement politely.',
    videoUrl: 'https://cdn.example.com/videos/meeting-language.mp4',
    order: 2,
    durationMinutes: 28,
    releaseDate: daysFromNow(-8),
  },
  {
    id: 'lesson-bank-basics',
    courseId: 'course-life-admin',
    title: 'Opening a bank account',
    description: 'Vocabulary, typical forms and questions you will hear while opening an Australian bank account.',
    videoUrl: 'https://cdn.example.com/videos/bank-basics.mp4',
    order: 1,
    durationMinutes: 18,
    releaseDate: daysFromNow(-6),
  },
  {
    id: 'lesson-medicare',
    courseId: 'course-life-admin',
    title: 'Booking GP appointments',
    description: 'Understand Medicare, referrals and useful scripts for talking with receptionists.',
    videoUrl: 'https://cdn.example.com/videos/medicare.mp4',
    order: 2,
    durationMinutes: 26,
    releaseDate: daysFromNow(-4),
  },
];

export const sampleAssignments: Assignment[] = [
  {
    id: 'assignment-tone',
    courseId: 'course-communications',
    lessonId: 'lesson-email-etiquette',
    title: 'Email rewrite practice',
    description: 'Rewrite informal internal email into a concise and culturally appropriate message.',
    attachmentUrl: 'https://cdn.example.com/assignments/email-rewrite.pdf',
    dueDate: daysFromNow(3, 12),
  },
  {
    id: 'assignment-meeting',
    courseId: 'course-communications',
    lessonId: 'lesson-meeting-language',
    title: 'Meeting phrases audio drill',
    description: 'Record yourself using the meeting sentence starters in the provided script.',
    dueDate: daysFromNow(5, 15),
  },
  {
    id: 'assignment-forms',
    courseId: 'course-life-admin',
    lessonId: 'lesson-bank-basics',
    title: 'Bank application worksheet',
    description: 'Fill out the form template with fictional client data to practice key vocabulary.',
    attachmentUrl: 'https://cdn.example.com/assignments/bank-form.docx',
    dueDate: daysFromNow(2, 9),
  },
];

export const sampleComments: LessonComment[] = [
  {
    id: 'comment-1',
    lessonId: 'lesson-email-etiquette',
    authorId: 'student-1',
    content: 'Can we say “circle back” in a formal email or is there a better option?',
    createdAt: daysFromNow(-1, 20),
    resolved: false,
  },
  {
    id: 'comment-2',
    lessonId: 'lesson-email-etiquette',
    authorId: 'teacher-1',
    content: 'Great question Haruto! Try “follow up” for most formal contexts.',
    createdAt: daysFromNow(0, 9),
    resolved: true,
    pinnedById: 'teacher-1',
  },
];

export const sampleSessions: ClassSession[] = [
  {
    id: 'session-1',
    courseId: 'course-communications',
    lessonId: 'lesson-email-etiquette',
    startsAt: daysFromNow(1, 10),
    endsAt: daysFromNow(1, 11),
    mode: 'online',
    location: 'Zoom',
  },
  {
    id: 'session-2',
    courseId: 'course-communications',
    lessonId: 'lesson-meeting-language',
    startsAt: daysFromNow(3, 17),
    endsAt: daysFromNow(3, 18),
    mode: 'in-person',
    location: 'Sydney Hub Room 3B',
  },
  {
    id: 'session-3',
    courseId: 'course-life-admin',
    startsAt: daysFromNow(4, 9),
    endsAt: daysFromNow(4, 10),
    mode: 'online',
    location: 'Teams',
  },
];

export const sampleEnrollments: Enrollment[] = [
  {
    id: 'enrol-1',
    courseId: 'course-communications',
    profileId: 'student-1',
    status: 'active',
  },
  {
    id: 'enrol-2',
    courseId: 'course-life-admin',
    profileId: 'student-2',
    status: 'active',
  },
];

export const sampleCourseDetails: CourseDetail[] = sampleCourses.map((course) => ({
  ...course,
  lessons: sampleLessons.filter((lesson) => lesson.courseId === course.id),
  assignments: sampleAssignments.filter((assignment) => assignment.courseId === course.id),
  sessions: sampleSessions.filter((session) => session.courseId === course.id),
}));

export const sampleDashboardSummary: DashboardSummary = {
  courses: sampleCourses,
  nextSession: sampleSessions[0],
  outstandingAssignments: sampleAssignments,
};
