import type { Metadata } from 'next';
import './global.css';

export const metadata: Metadata = {
  title: 'Newcomer Classroom Docs',
  description: 'Living handbook for onboarding a Supabase-powered newcomer classroom.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
