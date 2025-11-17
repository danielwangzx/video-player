import { createSession, deleteSession, moveSession } from './scheduling';

const baseSession = {
  id: 'session-1',
  courseId: 'course',
  lessonId: 'lesson',
  startsAt: '2024-01-01T10:00:00.000Z',
  endsAt: '2024-01-01T11:00:00.000Z',
  mode: 'online' as const,
  location: 'Zoom',
};

describe('scheduling helpers', () => {
  it('creates a session immutably', () => {
    const sessions = createSession([baseSession], {
      courseId: 'course',
      lessonId: 'lesson',
      startsAt: '2024-01-02T10:00:00.000Z',
      endsAt: '2024-01-02T11:00:00.000Z',
      mode: 'online',
      location: 'Sydney',
    });
    expect(sessions).toHaveLength(2);
  });

  it('moves a session', () => {
    const [moved] = moveSession([baseSession], 'session-1', 60);
    expect(moved.startsAt).toContain('11:00');
  });

  it('deletes a session', () => {
    const sessions = deleteSession([baseSession], 'session-1');
    expect(sessions).toHaveLength(0);
  });
});
