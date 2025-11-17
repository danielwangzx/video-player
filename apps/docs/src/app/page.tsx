const sections = [
  {
    title: 'Architecture at a glance',
    description:
      'Nx keeps the monorepo modular. Web + Docs run on Next.js App Router, while shared domain logic lives under packages/. Supabase provides auth, storage and realtime features.',
    bullets: [
      'apps/web → primary application with teacher & student views',
      'apps/docs → internal handbook served off the same repo',
      'packages/* → shared UI, Supabase client, scheduling helpers and typed domain models',
    ],
  },
  {
    title: 'Supabase schema',
    description:
      'The supabase/migrations folder contains the initial SQL for tables: profiles, courses, lessons, assignments, lesson_comments and class_sessions.',
    bullets: [
      'Storage buckets: video (private) + assignments (authenticated read)',
      'RLS policies assume profile_id is embedded via Supabase Auth JWT',
      'Edge Functions are optional—use them if teachers need bulk import or moderation flows',
    ],
  },
  {
    title: 'Local workflow',
    description:
      'Everything runs via docker-compose up. The web container runs nx run web:dev while the docs container exposes the handbook on port 3001.',
    bullets: [
      'Copy .env.example → .env.local and set Supabase credentials',
      'pnpm nx graph to visualise dependencies after you add new packages',
      'Use packages/supabase-client to extend data access – UI never talks to Supabase directly',
    ],
  },
];

export default function DocsHome() {
  return (
    <main className="mx-auto max-w-4xl space-y-12 px-4 py-16">
      <header className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-wider text-slate-500">Newcomer Classroom Platform</p>
        <h1 className="text-4xl font-semibold text-slate-900">Build notes & onboarding guide</h1>
        <p className="text-sm text-slate-500">
          Snapshot of the MVP scope: user auth, course management, assignments, realtime comments and a timetable grid backed by Supabase.
        </p>
      </header>
      {sections.map((section) => (
        <section key={section.title} className="rounded-3xl bg-white/80 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-400">{section.title}</p>
          <p className="mt-2 text-base text-slate-600">{section.description}</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-slate-700">
            {section.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
