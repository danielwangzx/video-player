import {
  sampleAssignments,
  sampleComments,
  sampleCourseDetails,
  sampleCourses,
  sampleDashboardSummary,
  sampleProfiles,
  sampleSessions,
  type Assignment,
  type ClassSession,
  type Course,
  type CourseDetail,
  type DashboardSummary,
  type LessonComment,
  type Profile,
} from '@immigrant-classroom/domain-model';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type CommentInput = {
  lessonId: string;
  authorId: string;
  content: string;
};

interface CourseRepository {
  getProfile(profileId: string): Promise<Profile>;
  listCourses(profileId: string): Promise<Course[]>;
  getCourseDetail(courseId: string): Promise<CourseDetail | undefined>;
  getLessonComments(lessonId: string): Promise<LessonComment[]>;
  addLessonComment(input: CommentInput): Promise<LessonComment>;
  getDashboard(profileId: string): Promise<DashboardSummary>;
  listAssignments(profileId: string): Promise<Assignment[]>;
  listSessions(profileId: string): Promise<ClassSession[]>;
}

const env = {
  url: process.env['NEXT_PUBLIC_SUPABASE_URL'],
  anonKey: process.env['NEXT_PUBLIC_SUPABASE_ANON_KEY'],
  useMocks: process.env['NEXT_PUBLIC_SUPABASE_USE_MOCKS'] ?? 'true',
};

const shouldMock =
  env.useMocks !== 'false' || !env.url || !env.anonKey || process.env['NODE_ENV'] === 'test';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const randomId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : Math.random().toString(16).slice(2);

class MockRepository implements CourseRepository {
  private comments = [...sampleComments];

  async getProfile(profileId: string) {
    return sampleProfiles.find((profile) => profile.id === profileId) ?? sampleProfiles[0];
  }

  async listCourses(profileId: string) {
    await wait(200);
    return sampleCourses.filter(
      (course) => sampleDashboardSummary.courses.find((c) => c.id === course.id) || profileId,
    );
  }

  async getCourseDetail(courseId: string) {
    await wait(150);
    return sampleCourseDetails.find((course) => course.id === courseId);
  }

  async getLessonComments(lessonId: string) {
    await wait(80);
    return this.comments.filter((comment) => comment.lessonId === lessonId);
  }

  async addLessonComment(input: CommentInput) {
    const comment: LessonComment = {
      id: `mock-comment-${randomId()}`,
      lessonId: input.lessonId,
      authorId: input.authorId,
      content: input.content,
      createdAt: new Date().toISOString(),
      resolved: false,
    };
    this.comments = [comment, ...this.comments];
    return comment;
  }

  async getDashboard() {
    await wait(100);
    return sampleDashboardSummary;
  }

  async listAssignments(profileId: string) {
    await wait(50);
    return sampleAssignments.slice(0, profileId.length ? sampleAssignments.length : 1);
  }

  async listSessions() {
    await wait(50);
    return sampleSessions;
  }
}

class SupabaseRepository implements CourseRepository {
  private client: SupabaseClient;

  constructor() {
    if (!env.url || !env.anonKey) {
      throw new Error('Supabase environment variables are missing.');
    }

    this.client = createClient(env.url, env.anonKey);
  }

  async getProfile(profileId: string) {
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', profileId)
      .single();
    if (error) {
      throw error;
    }
    return data as Profile;
  }

  async listCourses(profileId: string) {
    const { data, error } = await this.client
      .from('courses')
      .select('*')
      .contains('enrolled_profile_ids', [profileId]);
    if (error) {
      throw error;
    }
    return data as Course[];
  }

  async getCourseDetail(courseId: string) {
    const { data, error } = await this.client
      .from('courses')
      .select(
        `
        *,
        lessons(*),
        assignments(*),
        class_sessions(*)
      `,
      )
      .eq('id', courseId)
      .single();
    if (error) {
      throw error;
    }
    const { lessons, assignments, class_sessions: sessions, ...course } = data as any;
    return {
      ...(course as Course),
      lessons,
      assignments,
      sessions,
    } as CourseDetail;
  }

  async getLessonComments(lessonId: string) {
    const { data, error } = await this.client
      .from('lesson_comments')
      .select('*')
      .eq('lesson_id', lessonId)
      .order('created_at', { ascending: false });
    if (error) {
      throw error;
    }
    return data as LessonComment[];
  }

  async addLessonComment(input: CommentInput) {
    const { data, error } = await this.client
      .from('lesson_comments')
      .insert({
        lesson_id: input.lessonId,
        author_id: input.authorId,
        content: input.content,
      })
      .select('*')
      .single();
    if (error) {
      throw error;
    }
    return data as LessonComment;
  }

  async getDashboard(profileId: string) {
    const { data, error } = await this.client.rpc('dashboard_summary', {
      input_profile_id: profileId,
    });
    if (error) {
      throw error;
    }
    return data as DashboardSummary;
  }

  async listAssignments(profileId: string) {
    const { data, error } = await this.client
      .from('assignments')
      .select('*')
      .contains('assigned_profile_ids', [profileId]);
    if (error) {
      throw error;
    }
    return data as Assignment[];
  }

  async listSessions(profileId: string) {
    const { data, error } = await this.client
      .from('class_sessions')
      .select('*')
      .contains('profile_ids', [profileId]);
    if (error) {
      throw error;
    }
    return data as ClassSession[];
  }
}

const repository: CourseRepository = shouldMock ? new MockRepository() : new SupabaseRepository();

export const fetchProfile = (profileId: string) => repository.getProfile(profileId);
export const fetchDashboardSummary = (profileId: string) => repository.getDashboard(profileId);
export const fetchCoursesForProfile = (profileId: string) => repository.listCourses(profileId);
export const fetchCourseDetail = (courseId: string) => repository.getCourseDetail(courseId);
export const fetchLessonComments = (lessonId: string) => repository.getLessonComments(lessonId);
export const submitLessonComment = (input: CommentInput) => repository.addLessonComment(input);
export const fetchAssignmentsForProfile = (profileId: string) =>
  repository.listAssignments(profileId);
export const fetchSessionsForProfile = (profileId: string) => repository.listSessions(profileId);
