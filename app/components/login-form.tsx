'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';
import { useSession } from 'next-auth/react';

export function LoginForm() {
    const { data: session } = useSession();
    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined,
    );

    return (
    <form action={formAction} className="space-y-5 font-sans">
      {session?.user?.name && (
        <p className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 text-sm text-[#1F2937]">
          Signed in as <span className="font-semibold">{session.user.name}</span>
        </p>
      )}

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-[#1F2937]"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="you@example.com"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder-slate-400 shadow-sm outline-none transition focus:border-[#2E6F40] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]/20"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-[#1F2937]"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="••••••"
          minLength={6}
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder-slate-400 shadow-sm outline-none transition focus:border-[#2E6F40] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]/20"
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-lg border border-[#E07A5F]/40 bg-[#E07A5F]/10 px-3.5 py-2.5 text-sm font-medium text-[#1F2937]"
        >
          {errorMessage}
        </div>
      )}

      <button
        aria-disabled={isPending}
        disabled={isPending}
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-[#2E6F40] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245a33] focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}