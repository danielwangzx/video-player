'use client';

import {
  AssignmentList,
  Button,
  Card,
  CardContent,
  CardHeader,
  CommentThread,
  LessonList,
  SectionHeading,
  SessionList,
} from '@immigrant-classroom/ui';
import {
  fetchCourseDetail,
  fetchLessonComments,
  submitLessonComment,
} from '@immigrant-classroom/supabase-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2, Paperclip } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSessionStore } from '../../../../state/session-store';

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { profile } = useSessionStore();
  const [activeLessonId, setActiveLessonId] = useState<string>();
  const queryClient = useQueryClient();

  const { data: course, isLoading } = useQuery({
    queryKey: ['course-detail', courseId],
    queryFn: () => fetchCourseDetail(courseId),
  });

  useEffect(() => {
    if (course && !activeLessonId) {
      setActiveLessonId(course.lessons[0]?.id);
    }
  }, [course, activeLessonId]);

  const { register, handleSubmit, reset } = useForm<{ content: string }>();

  const { data: comments } = useQuery({
    queryKey: ['lesson-comments', activeLessonId],
    queryFn: () => (activeLessonId ? fetchLessonComments(activeLessonId) : Promise.resolve([])),
    enabled: Boolean(activeLessonId),
  });

  const mutation = useMutation({
    mutationFn: (values: { content: string }) =>
      submitLessonComment({
        authorId: profile.id,
        lessonId: activeLessonId!,
        content: values.content,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lesson-comments', activeLessonId] });
      reset();
    },
  });

  if (!isLoading && !course) {
    return <p className="text-sm text-slate-500">Course not found.</p>;
  }

  const activeLesson = course?.lessons.find((lesson) => lesson.id === activeLessonId);
  const lessonAssignments = course?.assignments.filter(
    (assignment) => assignment.lessonId === activeLessonId,
  );

  return (
    <div className="space-y-6">
      {isLoading && <p className="text-sm text-slate-500">Loading course…</p>}
      {course && (
        <>
          <header className="rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-card">
            <p className="text-xs uppercase tracking-wide text-slate-400">{course.languageLevel}</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold text-slate-900">{course.title}</h1>
                <p className="mt-2 text-sm text-slate-500">{course.description}</p>
              </div>
              <Button variant="secondary" onClick={() => window?.open(course.thumbnailUrl, '_blank')}>
                View resources
                <Paperclip className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </header>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Card className="overflow-hidden border-none bg-slate-950 text-white">
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                {activeLesson?.videoUrl ? (
                  <video className="h-full w-full object-cover" controls src={activeLesson.videoUrl}>
                    Your browser does not support embedded video.
                  </video>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-white/60">
                    Select a lesson to preview the video
                  </div>
                )}
              </div>
              <CardContent className="space-y-2 pt-4 text-slate-100">
                <p className="text-lg font-semibold">{activeLesson?.title ?? 'Select a lesson'}</p>
                <p className="text-sm text-white/70">{activeLesson?.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <SectionHeading
                  title="Lesson plan"
                  description="Drag-and-drop friendly lessons from Supabase data."
                />
              </CardHeader>
              <CardContent>
                <LessonList
                  lessons={course.lessons}
                  activeLessonId={activeLessonId}
                  onSelect={(lesson) => setActiveLessonId(lesson.id)}
                />
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <SectionHeading title="Assignments" description="Share context and downloads." />
              </CardHeader>
              <CardContent>
                {lessonAssignments && lessonAssignments.length > 0 ? (
                  <AssignmentList assignments={lessonAssignments} />
                ) : (
                  <p className="text-sm text-slate-500">No assignments for this lesson.</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <SectionHeading title="Live sessions" description="What is scheduled next?" />
              </CardHeader>
              <CardContent>
                <SessionList sessions={course.sessions ?? []} />
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <Card>
              <CardHeader>
                <SectionHeading title="Comments" description="Realtime friendly Q&A space." />
              </CardHeader>
              <CardContent className="space-y-4">
                <CommentThread comments={comments ?? []} currentProfileId={profile.id} />

                <form
                  onSubmit={handleSubmit((values) => mutation.mutate(values))}
                  className="space-y-2"
                >
                  <textarea
                    className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm shadow-sm focus:border-brand focus:outline-none"
                    placeholder="Ask a question or leave an announcement"
                    {...register('content', { required: true })}
                  />
                  <Button
                    type="submit"
                    disabled={mutation.isPending || !activeLessonId}
                    className="w-full"
                  >
                    {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Share update
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <SectionHeading
                  title="Lesson attachments"
                  description="Upload via Supabase Storage."
                />
              </CardHeader>
              <CardContent className="space-y-3">
                {lessonAssignments?.map((assignment) =>
                  assignment.attachmentUrl ? (
                    <a
                      key={assignment.id}
                      href={assignment.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 hover:border-brand"
                    >
                      <span>{assignment.title}</span>
                      <Paperclip className="h-4 w-4" />
                    </a>
                  ) : null,
                )}
                {!lessonAssignments?.some((assignment) => assignment.attachmentUrl) && (
                  <p className="text-sm text-slate-500">No files uploaded yet.</p>
                )}
              </CardContent>
            </Card>
          </section>
        </>
      )}
    </div>
  );
}
