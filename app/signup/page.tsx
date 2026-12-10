import Link from 'next/link';
import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import { SignupForm } from '@/components/auth/SignupForm';

export default async function SignupPage() {
  const session = await auth();

  if (session?.user) {
    redirect('/recipes');
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 py-12 font-sans">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E6F40]">
            MealPlanner
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1F2937]">
            Create an account
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign up to save your own recipes and plan your week.
          </p>
        </div>

        <SignupForm />

        <p className="mt-6 text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            className="font-semibold text-[#2E6F40] underline underline-offset-4"
            href="/login"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
