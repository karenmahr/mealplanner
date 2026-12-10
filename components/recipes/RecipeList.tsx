import type { Recipe } from '@/types';

import PreviewCard from './PreviewCard';

type RecipeListProps = {
  recipes: Recipe[];
};

export default function RecipeList({ recipes }: RecipeListProps) {
  if (recipes.length === 0) {
    return (
      <p className="text-slate-600">
        No recipes yet. Create one to get started.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <PreviewCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
