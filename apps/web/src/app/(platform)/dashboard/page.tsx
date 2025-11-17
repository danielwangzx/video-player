'use client';

import {
  AssignmentList,
  Button,
  Card,
  CardContent,
  CardHeader,
  CourseCard,
  SectionHeading,
  SessionList,
} from '@immigrant-classroom/ui';
import { formatDateRange } from '@immigrant-classroom/utils';
import {
  fetchCoursesForProfile,
  fetchDashboardSummary,
  fetchSessionsForProfile,
} from '@immigrant-classroom/supabase-client';
import { useQuery } from '@tanstack/react-query';
import { ChevronRight, Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useSessionStore } from '../../../state/session-store';

export default function DashboardPage() {
  const router = useRouter();
  const { profile } = useSessionStore();

  const { data: dashboard, isLoading: loadingDashboard } = useQuery({
    queryKey: ['dashboard', profile.id],
    queryFn: () => fetchDashboardSummary(profile.id),
  });

  const { data: courses, isLoading: loadingCourses } = useQuery({
    queryKey: ['courses', profile.id],
    queryFn: () => fetchCoursesForProfile(profile.id),
  });

  const { data: sessions } = useQuery({
    queryKey: ['sessions', profile.id],
    queryFn: () => fetchSessionsForProfile(profile.id),
  });

  const summaryCards = useMemo(
    () => [
      {
        label: 'Upcoming session',
        value: dashboard?.nextSession
          ? formatDateRange(dashboard.nextSession.startsAt, dashboard.nextSession.endsAt)
          : 'No live classes scheduled',
      },
      {
        label: 'Assignments due',
        value: dashboard?.outstandingAssignments.length ?? 0,
        description: 'next 7 days',
      },
    ],
    [dashboard],
  );

  const isLoading = loadingDashboard || loadingCourses;

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-wider text-slate-400">Welcome back</p>
        <h1 className="text-3xl font-semibold text-slate-900">
          {profile.role === 'teacher' ? 'Teacher' : 'Student'} Workspace
        </h1>
        <p className="text-sm text-slate-500">
          Centralise your courses, lessons and assignments powered by Supabase data.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => router.push('/auth/sign-in')} variant="secondary">
            Switch Persona
          </Button>
          <Button variant="primary" onClick={() => router.push('/courses/course-communications')}>
            <Play className="mr-2 h-4 w-4" />
            Jump into a lesson
          </Button>
        </div>
      </header>

      <section>
        <SectionHeading title="At a glance" description="Key actions across your workspace" />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {summaryCards.map((card) => (
            <Card key={card.label}>
              <CardHeader className="pb-2 text-xs uppercase tracking-wide text-slate-400">
                {card.label}
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-slate-900">{card.value}</p>
                {card.description && <p className="text-xs text-slate-500">{card.description}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="My courses"
          description="Courses available based on your enrolments."
          action={
            <Button variant="ghost" onClick={() => router.push('/courses/course-communications')}>
              View all
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          }
        />
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {isLoading && <p className="text-sm text-slate-500">Loading courses…</p>}
          {!isLoading &&
            courses?.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onSelect={(courseId) => router.push(`/courses/${courseId}`)}
              />
            ))}
          {!isLoading && !courses?.length && (
            <p className="text-sm text-slate-500">You do not have any assigned courses yet.</p>
          )}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <SectionHeading
              title="Assignments"
              description="Keep students on track with downloadable briefs."
            />
          </CardHeader>
          <CardContent>
            {dashboard?.outstandingAssignments ? (
              <AssignmentList assignments={dashboard.outstandingAssignments} />
            ) : (
              <p className="text-sm text-slate-500">No assignments were returned.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <SectionHeading title="Live timetable" description="Drag-and-drop ready schedule" />
          </CardHeader>
          <CardContent>
            {sessions ? (
              <SessionList sessions={sessions} />
            ) : (
              <p className="text-sm text-slate-500">No sessions scheduled.</p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
