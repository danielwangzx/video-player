import { sampleCourses, sampleLessons } from './sample-data';

describe('domain model sample data', () => {
  it('connects lessons to a valid course', () => {
    const hasUnknownCourse = sampleLessons.some(
      (lesson) => !sampleCourses.find((course) => course.id === lesson.courseId),
    );

    expect(hasUnknownCourse).toBe(false);
  });
});
