'use client';

import { useActionState, useState } from 'react';

import { deleteRecipe, type RecipeFormState } from '@/lib/recipe-actions';
import { Button } from '@/components/ui/Button';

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
      <Button
        className="text-red-700 hover:text-red-800"
        onClick={() => setIsConfirming(true)}
        type="button"
        variant="text"
      >
        Delete recipe
      </Button>
    );
  }

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-slate-700">Delete this recipe?</span>
      <Button disabled={isPending} type="submit" variant="danger">
        {isPending ? 'Deleting...' : 'Yes, delete'}
      </Button>
      <Button
        className="text-slate-700 hover:text-slate-900"
        disabled={isPending}
        onClick={() => setIsConfirming(false)}
        type="button"
        variant="text"
      >
        Cancel
      </Button>
      {state.message ? (
        <p className="w-full text-sm text-red-700" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
