import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from 'next-auth/react';
import { Suspense } from "react";
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { SignOutButton } from '@/app/components/sign-out-button';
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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <Suspense fallback={<header className="h-16 border-b bg-white" />}>
            <header className="h-16 border-b bg-white px-6 flex items-center justify-between">
              <Link href="/" className="font-bold text-lg">
                Meal Planner
              </Link>

              <div className="flex items-center gap-4">
                {session?.user ? (
                  <>
                    <span className="text-sm text-gray-600">
                      {session.user.name}
                    </span>
                    <SignOutButton />
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    Sign In
                  </Link>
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