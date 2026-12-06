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
        className="font-semibold text-red-700 underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-red-700"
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
        className="rounded-lg bg-red-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2 disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? 'Deleting...' : 'Yes, delete'}
      </button>
      <button
        className="text-sm font-semibold text-slate-700 underline underline-offset-4"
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
