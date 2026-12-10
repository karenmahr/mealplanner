'use server';

import bcrypt from 'bcryptjs';
import { AuthError } from 'next-auth';
import { z } from 'zod';

import { signIn } from '@/auth';
import { sql } from '@/lib/mealplanner-db';

export type SignupState = {
  message?: string;
  fieldErrors?: Partial<
    Record<'name' | 'email' | 'password' | 'confirmPassword', string>
  >;
  values?: { name: string; email: string };
};

const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Add your name.')
      .max(120, 'Keep your name under 120 characters.'),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email('Enter a valid email address.')
      .max(255),
    // bcrypt only uses the first 72 bytes, so longer passwords are cut off.
    password: z
      .string()
      .min(6, 'Use at least 6 characters.')
      .max(72, 'Use 72 characters or fewer.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'The passwords do not match.',
    path: ['confirmPassword'],
  });

export async function registerUser(
  _prevState: SignupState,
  formData: FormData
): Promise<SignupState> {
  const values = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
  };

  const parsed = signupSchema.safeParse({
    ...values,
    password: formData.get('password') ?? '',
    confirmPassword: formData.get('confirmPassword') ?? '',
  });

  if (!parsed.success) {
    const fieldErrors: SignupState['fieldErrors'] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof NonNullable<
        SignupState['fieldErrors']
      >;
      fieldErrors[field] ??= issue.message;
    }
    return { message: 'Please fix the fields below.', fieldErrors, values };
  }

  const { name, email, password } = parsed.data;

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const rows = (await sql`
      INSERT INTO users (name, email, password_hash)
      VALUES (${name}, ${email}, ${passwordHash})
      ON CONFLICT (email) DO NOTHING
      RETURNING id
    `) as { id: number }[];

    if (rows.length === 0) {
      return {
        message: 'An account with that email already exists. Try signing in.',
        values,
      };
    }
  } catch (error) {
    console.error('Failed to create account:', error);
    return {
      message: 'Could not create your account. Please try again.',
      values,
    };
  }

  // Sign the new user in right away. signIn redirects by throwing, so only AuthError is caught.
  try {
    await signIn('credentials', { email, password, redirectTo: '/recipes' });
  } catch (error) {
    if (error instanceof AuthError) {
      return { message: 'Your account was created. Please sign in.', values };
    }
    throw error;
  }

  return {};
}
