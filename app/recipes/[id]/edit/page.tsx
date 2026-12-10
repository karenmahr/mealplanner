import { notFound, redirect } from 'next/navigation';

import { auth } from '@/auth';
import RecipeForm from '@/components/recipes/RecipeForm';
import { isRecipeOwner } from '@/lib/current-user';
import { updateRecipe } from '@/lib/recipe-actions';
import { getRecipeById } from '@/lib/recipes';
import { BackLink } from '@/components/ui/BackLink';
import { TextLink } from '@/components/ui/TextLink';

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
          <TextLink href={`/recipes/${recipe.id}`}>Back to the recipe</TextLink>
        </p>
      </main>
    );
  }

  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <BackLink className="mb-6" href={`/recipes/${recipe.id}`}>
        Recipe details
      </BackLink>
      <RecipeForm
        action={updateRecipe.bind(null, recipe.id)}
        cancelHref={`/recipes/${recipe.id}`}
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
