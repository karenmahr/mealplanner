'use client';

import { useActionState, useState } from 'react';

import { deleteRecipe, type RecipeFormState } from '@/lib/recipe-actions';

type DeleteRecipeButtonProps = {
  recipeId: string;
};

// Asks once more before deleting, since a deleted recipe can't be brought back.
export default function DeleteRecipeButton({
  recipeId,
}: DeleteRecipeButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [state, formAction, isPending] = useActionState<
    RecipeFormState,
    FormData
  >(deleteRecipe.bind(null, recipeId), {});

  if (!isConfirming) {
    return (
      <button
        className="text-link text-red-700 hover:text-red-800"
        onClick={() => setIsConfirming(true)}
        type="button"
      >
        Delete recipe
      </button>
    );
  }

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-slate-700">Delete this recipe?</span>
      <button
        className="button-base button-danger"
        disabled={isPending}
        type="submit"
      >
        {isPending ? 'Deleting...' : 'Yes, delete'}
      </button>
      <button
        className="text-link text-slate-700 hover:text-slate-900"
        disabled={isPending}
        onClick={() => setIsConfirming(false)}
        type="button"
      >
        Cancel
      </button>
      {state.message ? (
        <p className="w-full text-sm text-red-700" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
