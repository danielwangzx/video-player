insert into public.profiles (id, email, full_name, role, language_level)
values
  ('11111111-1111-1111-1111-111111111111', 'amelia.lawson@example.com', 'Amelia Lawson', 'teacher', 'advanced'),
  ('22222222-2222-2222-2222-222222222222', 'haruto.tanaka@example.com', 'Haruto Tanaka', 'student', 'intermediate')
on conflict (id) do nothing;

insert into public.courses (id, title, description, language_level, teacher_id, duration_minutes)
values (
  '33333333-3333-3333-3333-333333333333',
  'Workplace English & Communication',
  'Email tone, meetings and presentation drills tailored for new arrivals.',
  'intermediate',
  '11111111-1111-1111-1111-111111111111',
  520
) on conflict (id) do nothing;

insert into public.lessons (id, course_id, title, description, video_url, lesson_order, duration_minutes)
values (
  '44444444-4444-4444-4444-444444444444',
  '33333333-3333-3333-3333-333333333333',
  'Email structure',
  'Turn informal notes into professional action plans.',
  'https://cdn.example.com/videos/email-structure.mp4',
  1,
  22
) on conflict (id) do nothing;
