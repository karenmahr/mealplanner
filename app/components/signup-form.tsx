'use client';

import { useActionState } from 'react';

import { registerUser, type SignupState } from '@/lib/signup-action';

const inputClass =
  'mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] placeholder-slate-400 shadow-sm outline-none transition focus:border-[#2E6F40] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]/20';

type FieldName = keyof NonNullable<SignupState['fieldErrors']>;

const fields: {
  name: FieldName;
  label: string;
  type: string;
  autoComplete: string;
}[] = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm password',
    type: 'password',
    autoComplete: 'new-password',
  },
];

export function SignupForm() {
  const [state, formAction, isPending] = useActionState<SignupState, FormData>(
    registerUser,
    {}
  );
  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="space-y-5 font-sans"
      // Remount after an error so name and email keep what the user typed.
      key={JSON.stringify(state.values ?? null)}
    >
      {fields.map((field) => {
        const id = `signup-${field.name}`;
        const error = errors[field.name];
        const defaultValue =
          field.name === 'name' || field.name === 'email'
            ? state.values?.[field.name]
            : undefined;

        return (
          <div key={field.name}>
            <label
              className="block text-sm font-semibold text-[#1F2937]"
              htmlFor={id}
            >
              {field.label}
            </label>
            <input
              aria-describedby={error ? `${id}-error` : undefined}
              aria-invalid={error ? true : undefined}
              autoComplete={field.autoComplete}
              className={inputClass}
              defaultValue={defaultValue}
              id={id}
              minLength={field.type === 'password' ? 6 : undefined}
              name={field.name}
              required
              type={field.type}
            />
            {error ? (
              <p className="mt-1.5 text-sm text-red-700" id={`${id}-error`}>
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      {state.message ? (
        <div
          className="rounded-lg border border-[#E07A5F]/40 bg-[#E07A5F]/10 px-3.5 py-2.5 text-sm font-medium text-[#1F2937]"
          role="alert"
        >
          {state.message}
        </div>
      ) : null}

      <button
        className="w-full cursor-pointer rounded-lg bg-[#2E6F40] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245a33] focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isPending}
        type="submit"
      >
        {isPending ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}
