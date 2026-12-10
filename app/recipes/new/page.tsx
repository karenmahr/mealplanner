import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import RecipeForm from '@/components/recipes/RecipeForm';
import { TextLink } from '@/components/ui/TextLink';
import { createRecipe } from '@/lib/recipe-actions';

export default async function NewRecipePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <TextLink className="mb-6 inline-flex" href="/recipes">
        ← Back to recipes
      </TextLink>
      <RecipeForm action={createRecipe} cancelHref="/recipes" mode="create" />
    </main>
  );
}
