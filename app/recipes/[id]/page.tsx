import { notFound } from 'next/navigation';

import { auth } from '@/auth';
import { getFeedbackByRecipeId } from '@/lib/feedback-db';

import DeleteRecipeButton from '@/components/recipes/DeleteRecipeButton';
import DetailsCard from '@/components/recipes/DetailsCard';
import { isRecipeOwner } from '@/lib/current-user';
import { getRecipeById } from '@/lib/recipes';
import FeedbackSection from '@/components/feedback/FeedbackSection';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { TextLink } from '@/components/ui/TextLink';

type RecipeDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function RecipeDetailsPage({
  params,
}: RecipeDetailsPageProps) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) notFound();

  const [initialReviews, session] = await Promise.all([
    getFeedbackByRecipeId(id),
    auth(),
  ]);

  const canEdit = await isRecipeOwner(recipe.userId);

  return (
    <main className="page-shell max-w-4xl py-12 sm:py-16">
      <div className="mb-4">
        <TextLink href="/recipes">← Back to recipes</TextLink>
      </div>
      {canEdit ? (
        <div className="mb-6 flex flex-wrap gap-3">
          <ButtonLink href={`/recipes/${recipe.id}/edit`} variant="secondary">
            Edit recipe
          </ButtonLink>
          <DeleteRecipeButton recipeId={recipe.id} />
        </div>
      ) : null}
      <DetailsCard recipe={recipe} />

      <FeedbackSection
        recipeId={id}
        initialReviews={initialReviews}
        isAuthenticated={Boolean(session?.user?.id)}
      />
    </main>
  );
}
