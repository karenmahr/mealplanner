import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

import { auth } from '@/auth';
import RecipeForm from '@/components/recipes/RecipeForm';
import { isRecipeOwner } from '@/lib/current-user';
import { updateRecipe } from '@/lib/recipe-actions';
import { getRecipeById } from '@/lib/recipes';

type EditRecipePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditRecipePage({ params }: EditRecipePageProps) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  if (!(await isRecipeOwner(recipe.userId))) {
    return (
      <main className="page-shell max-w-3xl py-12 sm:py-16">
        <p className="rounded-lg border border-stone-200 bg-white p-6 text-slate-700">
          You can only edit recipes you created.{' '}
          <Link
            className="font-semibold text-[#2E6F40] underline underline-offset-4"
            href={`/recipes/${recipe.id}`}
          >
            Back to the recipe
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <RecipeForm
        action={updateRecipe.bind(null, recipe.id)}
        initialValues={{
          title: recipe.title,
          description: recipe.description,
          imageUrl: recipe.imageUrl,
          instructions: recipe.instructions,
          prepTimeMinutes: recipe.prepTimeMinutes,
          ingredients: recipe.ingredients,
        }}
        mode="edit"
      />
    </main>
  );
}
