import 'server-only';

import { auth } from '@/auth';
import { getUserByEmail } from '@/lib/actions';

// Recipes belong to a user, so changes need the signed-in user's database id.
export async function getSignedInUserId(): Promise<number | null> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;

  const user = await getUserByEmail(email);
  return user ? Number(user.id) : null;
}

// Used by pages to decide whether to show the Edit and Delete buttons.
export async function isRecipeOwner(
  recipeUserId: string | null
): Promise<boolean> {
  if (!recipeUserId) return false;
  const userId = await getSignedInUserId();
  return userId !== null && String(userId) === recipeUserId;
}
