import type { ClassSession } from '@immigrant-classroom/domain-model';
import { addMinutes, differenceInMinutes, startOfWeek } from 'date-fns';
import type { Day } from 'date-fns';

export interface TimetableCell {
  id: string;
  day: string;
  startsAt: string;
  endsAt: string;
  durationMinutes: number;
  session?: ClassSession;
}

const createId = (prefix: string) => {
  const fallback = Math.random().toString(16).slice(2);
  const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : fallback;
  return `${prefix}-${id}`;
};

export const buildWeeklyGrid = (sessions: ClassSession[], startDay: Day = 1) => {
  const weekStart = startOfWeek(new Date(), { weekStartsOn: startDay });
  const grid: TimetableCell[] = sessions
    .map((session) => ({
      id: `cell-${session.id}`,
      day: new Date(session.startsAt).toDateString(),
      startsAt: session.startsAt,
      endsAt: session.endsAt,
      durationMinutes: differenceInMinutes(new Date(session.endsAt), new Date(session.startsAt)),
      session,
    }))
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());

  const days = [...new Set(grid.map((cell) => new Date(cell.startsAt).toLocaleDateString()))];

  return {
    weekStart,
    days,
    cells: grid,
  };
};

export const createSession = (
  sessions: ClassSession[],
  payload: Omit<ClassSession, 'id'> & { id?: string },
) => {
  const newSession: ClassSession = {
    id: payload.id ?? createId('session'),
    ...payload,
  };
  return [...sessions, newSession];
};

export const moveSession = (
  sessions: ClassSession[],
  sessionId: string,
  deltaMinutes: number,
) =>
  sessions.map((session) => {
    if (session.id !== sessionId) {
      return session;
    }
    const start = new Date(session.startsAt);
    const end = new Date(session.endsAt);
    return {
      ...session,
      startsAt: addMinutes(start, deltaMinutes).toISOString(),
      endsAt: addMinutes(end, deltaMinutes).toISOString(),
    };
  });

export const deleteSession = (sessions: ClassSession[], sessionId: string) =>
  sessions.filter((session) => session.id !== sessionId);
