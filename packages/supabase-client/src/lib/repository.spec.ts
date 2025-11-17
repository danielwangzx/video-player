import { fetchCoursesForProfile } from './repository';

describe('supabase repository mocks', () => {
  it('returns mock data without env vars', async () => {
    const courses = await fetchCoursesForProfile('student-1');
    expect(courses.length).toBeGreaterThan(0);
  });
});
