import Link from 'next/link';
import { notFound } from 'next/navigation';

import DeleteRecipeButton from '@/app/components/recipes/DeleteRecipeButton';
import DetailsCard from '@/app/components/recipes/DetailsCard';
import { isRecipeOwner } from '@/lib/current-user';
import { getRecipeById } from '@/lib/recipes';

type RecipeDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function RecipeDetailsPage({
  params,
}: RecipeDetailsPageProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  const canEdit = await isRecipeOwner(recipe.userId);

  return (
    <main className="page-shell max-w-4xl py-12 sm:py-16">
      <div className="mb-6 flex flex-wrap gap-4">
        <Link
          className="font-semibold text-[#2E6F40] underline underline-offset-4"
          href="/recipes"
        >
          Back to recipes
        </Link>
        {canEdit ? (
          <>
            <Link
              className="font-semibold text-[#2E6F40] underline underline-offset-4"
              href={`/recipes/${recipe.id}/edit`}
            >
              Edit recipe
            </Link>
            <DeleteRecipeButton recipeId={recipe.id} />
          </>
        ) : null}
      </div>
      <DetailsCard recipe={recipe} />
    </main>
  );
}
