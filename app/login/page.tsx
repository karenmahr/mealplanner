import Link from 'next/link';

import { LoginForm } from '@/app/components/login-form';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 py-12 font-sans">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2E6F40]">
            MealPlanner
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1F2937]">
            Sign In
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to create and organize your personal recipes.
          </p>
        </div>

        <LoginForm />

        <p className="mt-6 text-sm text-slate-600">
          New to MealPlanner?{' '}
          <Link
            className="font-semibold text-[#2E6F40] underline underline-offset-4"
            href="/signup"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
