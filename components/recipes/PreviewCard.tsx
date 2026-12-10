import Image from 'next/image';
import type { Recipe } from '@/types';
import { ButtonLink } from '@/components/ui/ButtonLink';
import RecipeImagePlaceholder from './RecipeImagePlaceholder';

type PreviewCardProps = {
  recipe: Recipe;
};

export default function PreviewCard({ recipe }: PreviewCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      {recipe.imageUrl ? (
        <Image
          alt={recipe.title}
          className="h-52 w-full object-cover"
          height={416}
          src={recipe.imageUrl}
          width={640}
        />
      ) : (
        <RecipeImagePlaceholder className="h-52 w-full" />
      )}
      <div className="space-y-3 p-5">
        <p className="text-sm font-semibold text-[#2E6F40]">
          {recipe.prepTimeMinutes} minutes
        </p>
        <h2 className="font-display text-2xl font-bold text-[#1F2937]">
          {recipe.title}
        </h2>
        <p className="text-sm leading-6 text-slate-600">{recipe.description}</p>
        {recipe.ingredients.length > 0 ? (
          <p className="text-sm text-slate-500">
            {recipe.ingredients.map((ingredient) => ingredient.name).join(', ')}
          </p>
        ) : null}
        <ButtonLink
          className="w-fit"
          href={`/recipes/${recipe.id}`}
          variant="secondary"
        >
          View recipe
        </ButtonLink>
      </div>
    </article>
  );
}
