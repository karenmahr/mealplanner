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
            <header className="min-h-16 border-b bg-white px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link href="/" className="font-bold text-lg">
                  Meal Planner
                </Link>
                <nav
                  aria-label="Main"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <Link
                    href="/recipes"
                    className="text-[#1F2937] hover:text-[#2E6F40] hover:underline"
                  >
                    Recipes
                  </Link>
                  <Link
                    href="/planner"
                    className="text-[#1F2937] hover:text-[#2E6F40] hover:underline"
                  >
                    Planner
                  </Link>
                </nav>
              </div>

              <div className="flex items-center gap-4">
                {session?.user ? (
                  <>
                    <span className="text-sm text-gray-600">
                      {session.user.name}
                    </span>
                    <SignOutButton />
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="text-sm font-medium text-[#2E6F40] hover:underline"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/signup"
                      className="rounded-lg bg-[#2E6F40] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#245a33]"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </header>
          </Suspense>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
