import type { Metadata } from 'next';
import './globals.css';
import { SessionProvider } from 'next-auth/react';
import { Suspense } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { SignOutButton } from '@/components/auth/SignOutButton';
import Link from 'next/link';
import { auth } from '@/auth';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata: Metadata = {
  title: 'MealPlanner',
  description: 'A personal recipe collection and meal planner.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <html lang="en">
      <body className={`${inter.variable} ${plusJakartaSans.variable}`}>
        <SessionProvider>
          <Suspense fallback={<header className="h-16 border-b bg-white" />}>
            <header className="border-b bg-white">
              <div className="page-shell flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-6">
                  <Link href="/" className="font-display text-lg font-bold">
                    Meal Planner
                  </Link>
                  <nav aria-label="Main" className="flex items-center gap-1">
                    <Link href="/recipes" className="nav-link">
                      Recipes
                    </Link>
                    <Link href="/planner" className="nav-link">
                      Planner
                    </Link>
                  </nav>
                </div>
                <div className="flex items-center justify-end gap-2 border-t border-stone-200 pt-3 sm:border-0 sm:pt-0">
                  {session?.user ? (
                    <>
                      <span className="text-sm text-slate-600">
                        {session.user.name}
                      </span>
                      <SignOutButton />
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="nav-link">
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        className="button-base button-primary"
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </header>
          </Suspense>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
