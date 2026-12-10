'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { getSignedInUserId } from '@/lib/current-user';
import { sql } from '@/lib/mealplanner-db';

export type RecipeFormState = {
  message?: string;
  values?: Record<string, string>;
  fieldErrors?: Partial<Record<keyof RecipeFields, string>>;
};

const recipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Add a title.')
    .max(200, 'Keep the title under 200 characters.'),
  description: z
    .string()
    .trim()
    .min(1, 'Add a short description.')
    .max(500, 'Keep the description under 500 characters.'),
  imageUrl: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === '' || /^https:\/\/images\.unsplash\.com\//.test(value),
      'Use an image link from images.unsplash.com, or leave it empty.'
    ),
  instructions: z
    .string()
    .trim()
    .min(1, 'Add the instructions.')
    .max(5000, 'Keep the instructions under 5000 characters.'),
  prepTimeMinutes: z.coerce
    .number({ message: 'Enter the prep time in minutes.' })
    .int('Use whole minutes.')
    .min(1, 'Prep time must be at least 1 minute.')
    .max(1440, 'Prep time must be under 24 hours.'),
});

type RecipeFields = z.infer<typeof recipeSchema>;

const idSchema = z.string().regex(/^[1-9]\d*$/);

// Sent back on errors so the form keeps what the user typed.
function formValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string' && !key.startsWith('$')) values[key] = value;
  }
  return values;
}

function parseRecipe(formData: FormData) {
  const parsed = recipeSchema.safeParse({
    title: formData.get('title') ?? '',
    description: formData.get('description') ?? '',
    imageUrl: formData.get('imageUrl') ?? '',
    instructions: formData.get('instructions') ?? '',
    prepTimeMinutes: formData.get('prepTimeMinutes') ?? '',
  });

  if (parsed.success) return { ok: true as const, data: parsed.data };

  const fieldErrors: RecipeFormState['fieldErrors'] = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof RecipeFields;
    fieldErrors[field] ??= issue.message;
  }
  return { ok: false as const, fieldErrors };
}

export async function createRecipe(
  _prevState: RecipeFormState,
  formData: FormData
): Promise<RecipeFormState> {
  const userId = await getSignedInUserId();
  if (!userId) return { message: 'Please sign in to create a recipe.' };

  const parsed = parseRecipe(formData);
  if (!parsed.ok) {
    return {
      message: 'Please fix the fields below.',
      fieldErrors: parsed.fieldErrors,
      values: formValues(formData),
    };
  }

  const { title, description, imageUrl, instructions, prepTimeMinutes } =
    parsed.data;
  let newId: number;

  try {
    const rows = (await sql`
      INSERT INTO recipe (title, description, image_url, instructions, prep_time_minutes, user_id)
      VALUES (${title}, ${description}, ${imageUrl || null}, ${instructions}, ${prepTimeMinutes}, ${userId})
      RETURNING id
    `) as { id: number }[];
    newId = rows[0].id;
  } catch (error) {
    console.error('Failed to create recipe:', error);
    return { message: 'Could not save the recipe. Please try again.' };
  }

  revalidatePath('/recipes');
  redirect(`/recipes/${newId}`);
}

export async function updateRecipe(
  recipeId: string,
  _prevState: RecipeFormState,
  formData: FormData
): Promise<RecipeFormState> {
  if (!idSchema.safeParse(recipeId).success)
    return { message: 'Recipe not found.' };

  const userId = await getSignedInUserId();
  if (!userId) return { message: 'Please sign in to edit a recipe.' };

  const parsed = parseRecipe(formData);
  if (!parsed.ok) {
    return {
      message: 'Please fix the fields below.',
      fieldErrors: parsed.fieldErrors,
      values: formValues(formData),
    };
  }

  const { title, description, imageUrl, instructions, prepTimeMinutes } =
    parsed.data;

  try {
    // The user_id check means people can only change their own recipes.
    const rows = (await sql`
      UPDATE recipe
      SET title = ${title},
          description = ${description},
          image_url = ${imageUrl || null},
          instructions = ${instructions},
          prep_time_minutes = ${prepTimeMinutes}
      WHERE id = ${Number(recipeId)} AND user_id = ${userId}
      RETURNING id
    `) as { id: number }[];

    if (rows.length === 0) {
      return { message: 'You can only edit recipes you created.' };
    }
  } catch (error) {
    console.error('Failed to update recipe:', error);
    return { message: 'Could not save your changes. Please try again.' };
  }

  revalidatePath('/recipes');
  revalidatePath(`/recipes/${recipeId}`);
  redirect(`/recipes/${recipeId}`);
}

export async function deleteRecipe(recipeId: string): Promise<RecipeFormState> {
  if (!idSchema.safeParse(recipeId).success)
    return { message: 'Recipe not found.' };

  const userId = await getSignedInUserId();
  if (!userId) return { message: 'Please sign in to delete a recipe.' };

  try {
    const rows = (await sql`
      DELETE FROM recipe
      WHERE id = ${Number(recipeId)} AND user_id = ${userId}
      RETURNING id
    `) as { id: number }[];

    if (rows.length === 0) {
      return { message: 'You can only delete recipes you created.' };
    }
  } catch (error) {
    console.error('Failed to delete recipe:', error);
    return { message: 'Could not delete the recipe. Please try again.' };
  }

  revalidatePath('/recipes');
  redirect('/recipes');
}
