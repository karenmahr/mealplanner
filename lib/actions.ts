'use server';

import { neon } from '@neondatabase/serverless';
import { signIn } from '@/auth';
import { AuthError, User } from 'next-auth';

const sql = neon(process.env.DATABASE_URL!);

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

export type DbUser = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
};

export type PublicUser = Omit<DbUser, 'password_hash'>;

export async function getUserByEmail(email: string): Promise<DbUser | null> {
  try {
    const rows = await sql`
      SELECT id, name, email, password_hash
      FROM users
      WHERE LOWER(email) = LOWER(${email.trim()})
      LIMIT 1
    `;

    return (rows[0] as DbUser) ?? null;
  } catch (error) {
    console.error('Error fetching user by email:', error);
    throw new Error('Failed to fetch user.');
  }
}