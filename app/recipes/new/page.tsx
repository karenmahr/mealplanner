import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import RecipeForm from '@/components/recipes/RecipeForm';
import { BackLink } from '@/components/ui/BackLink';
import { createRecipe } from '@/lib/recipe-actions';

export default async function NewRecipePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <BackLink className="mb-6" href="/recipes">
        All recipes
      </BackLink>
      <RecipeForm action={createRecipe} cancelHref="/recipes" mode="create" />
    </main>
  );
}
