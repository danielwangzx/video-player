'use client';

import { Avatar, Button } from '@immigrant-classroom/ui';
import { cn } from '@immigrant-classroom/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';
import { useSessionStore } from '../../state/session-store';

const navLinks = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/auth/sign-in', label: 'Switch role', variant: 'ghost' as const },
];

export default function PlatformLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const { profile } = useSessionStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f3f7ff] to-[#fdfdfb]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row">
        <aside className="w-full rounded-3xl border border-slate-100 bg-white/90 p-6 shadow-card lg:max-w-xs">
          <div className="flex items-center gap-4">
            <Avatar src={profile.avatarUrl} fallback={profile.fullName} className="h-12 w-12" />
            <div>
              <p className="text-sm text-slate-500">Logged in as</p>
              <p className="text-lg font-semibold text-slate-900">{profile.fullName}</p>
              <p className="text-xs uppercase tracking-wide text-slate-400">{profile.role}</p>
            </div>
          </div>
          <nav className="mt-8 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={link.variant ?? 'secondary'}
                  className={cn(
                    'w-full justify-between rounded-2xl border border-transparent text-left',
                    pathname === link.href && link.variant !== 'ghost'
                      ? 'bg-brand text-white shadow-card'
                      : 'bg-slate-50 text-slate-600 hover:bg-white hover:border-brand/30',
                  )}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 space-y-6">{children}</main>
      </div>
    </div>
  );
}
