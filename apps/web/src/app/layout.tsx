import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import Providers from './providers';
import './global.css';

const outfit = Outfit({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Newcomer Classroom Platform',
  description: 'Course, assignment and scheduling hub for newcomer-focused educators.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
