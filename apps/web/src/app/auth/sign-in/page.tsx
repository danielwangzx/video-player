'use client';

import { Badge, Button, Card, CardContent, CardHeader } from '@immigrant-classroom/ui';
import { getAvailableProfiles, useSessionStore } from '../../../state/session-store';
import { useRouter } from 'next/navigation';

const profiles = getAvailableProfiles();

export default function SignInPage() {
  const router = useRouter();
  const { setProfile } = useSessionStore();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#f5f7ff] to-[#fff7ef] px-4 py-10">
      <div className="w-full max-w-3xl space-y-6 text-center">
        <p className="text-sm uppercase tracking-wide text-slate-500">Demo only</p>
        <h1 className="text-3xl font-semibold text-slate-900">Choose a persona</h1>
        <p className="text-sm text-slate-500">
          Select either a teacher or student profile to explore different UI states. When Supabase
          Auth is wired up you can replace this screen with the actual auth component.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {profiles.map((profile) => (
            <Card key={profile.id} className="text-left">
              <CardHeader>
                <Badge className="mb-2">{profile.role}</Badge>
                <h2 className="text-xl font-semibold text-slate-900">{profile.fullName}</h2>
                <p className="text-sm text-slate-500">Language level · {profile.languageLevel}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600">{profile.bio ?? 'Ready to learn.'}</p>
                <Button
                  className="w-full"
                  onClick={() => {
                    setProfile(profile);
                    router.push('/dashboard');
                  }}
                >
                  Continue as {profile.role}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
