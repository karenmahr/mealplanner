import type { Metadata } from 'next';
import './globals.css';
import { SessionProvider } from 'next-auth/react';
import { Suspense } from 'react';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { SignOutButton } from '@/components/auth/SignOutButton';
import SiteHeader from '@/components/navigation/SiteHeader';
import { ButtonLink } from '@/components/ui/ButtonLink';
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
            <SiteHeader
              authControls={
                session?.user ? (
                  <SignOutButton />
                ) : (
                  <>
                    <ButtonLink href="/login" variant="quiet">
                      Sign In
                    </ButtonLink>
                    <ButtonLink href="/signup">Sign Up</ButtonLink>
                  </>
                )
              }
              userName={session?.user?.name}
            />
          </Suspense>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
