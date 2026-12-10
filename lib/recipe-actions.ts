'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { getSignedInUserId } from '@/lib/current-user';
import { sql } from '@/lib/mealplanner-db';
type RecipeField = keyof RecipeFields | 'ingredients';

export type RecipeFormState = {
  message?: string;
  values?: Record<string, string>;
  fieldErrors?: Partial<Record<RecipeField, string>>;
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

const ingredientsSchema = z
  .array(
    z.object({
      name: z
        .string()
        .trim()
        .min(1, 'Add an ingredient name.')
        .max(120, 'Ingredient names must be 120 characters or less.'),
      quantity: z
        .string()
        .trim()
        .min(1, 'Add a quantity for each ingredient.')
        .max(80, 'Quantities must be 80 characters or less.'),
    })
  )
  .min(1, 'Add at least one ingredient.')
  .max(30, 'A recipe can have up to 30 ingredients.');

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

  let rawIngredients: unknown;
  try {
    rawIngredients = JSON.parse(String(formData.get('ingredients') ?? '[]'));
  } catch {
    rawIngredients = [];
  }
  const parsedIngredients = ingredientsSchema.safeParse(rawIngredients);

  if (parsed.success && parsedIngredients.success) {
    const ingredients = parsedIngredients.data.map((ingredient) => ({
      name: ingredient.name.toLowerCase().replace(/\s+/g, ' '),
      quantity: ingredient.quantity,
    }));
    const uniqueNames = new Set(
      ingredients.map((ingredient) => ingredient.name)
    );

    if (uniqueNames.size === ingredients.length) {
      return { ok: true as const, data: parsed.data, ingredients };
    }
  }

  const fieldErrors: RecipeFormState['fieldErrors'] = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof RecipeFields;
      fieldErrors[field] ??= issue.message;
    }
  }
  fieldErrors.ingredients ??= parsedIngredients.success
    ? 'Each ingredient can only be added once.'
    : (parsedIngredients.error.issues[0]?.message ??
      'Add the recipe ingredients.');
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
  const ingredients = parsed.ingredients;
  let newId: number;

  try {
    const rows = (await sql`
      WITH new_recipe AS (
        INSERT INTO recipe (title, description, image_url, instructions, prep_time_minutes, user_id)
        VALUES (${title}, ${description}, ${imageUrl || null}, ${instructions}, ${prepTimeMinutes}, ${userId})
        RETURNING id
      ), ingredient_rows AS (
        SELECT name, quantity
        FROM jsonb_to_recordset(${JSON.stringify(ingredients)}::jsonb)
          AS input(name text, quantity text)
      ), known_ingredients AS (
        INSERT INTO ingredient (name)
        SELECT name FROM ingredient_rows
        ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
        RETURNING id, name
      ), saved_ingredients AS (
        INSERT INTO ingredients (recipe_id, ingredient_id, quantity)
        SELECT new_recipe.id, known_ingredients.id, ingredient_rows.quantity
        FROM new_recipe
        JOIN ingredient_rows ON TRUE
        JOIN known_ingredients ON known_ingredients.name = ingredient_rows.name
        RETURNING recipe_id
      )
      SELECT id FROM new_recipe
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
  const ingredients = parsed.ingredients;

  try {
    // The user_id check means people can only change their own recipes.
    const rows = (await sql`
      WITH updated_recipe AS (
        UPDATE recipe
        SET title = ${title},
            description = ${description},
            image_url = ${imageUrl || null},
            instructions = ${instructions},
            prep_time_minutes = ${prepTimeMinutes}
        WHERE id = ${Number(recipeId)} AND user_id = ${userId}
        RETURNING id
      ), ingredient_rows AS (
        SELECT name, quantity
        FROM jsonb_to_recordset(${JSON.stringify(ingredients)}::jsonb)
          AS input(name text, quantity text)
      ), known_ingredients AS (
        INSERT INTO ingredient (name)
        SELECT name FROM ingredient_rows
        ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
        RETURNING id, name
      ), removed_ingredients AS (
        DELETE FROM ingredients
        WHERE recipe_id IN (SELECT id FROM updated_recipe)
      ), saved_ingredients AS (
        INSERT INTO ingredients (recipe_id, ingredient_id, quantity)
        SELECT updated_recipe.id, known_ingredients.id, ingredient_rows.quantity
        FROM updated_recipe
        JOIN ingredient_rows ON TRUE
        JOIN known_ingredients ON known_ingredients.name = ingredient_rows.name
        ON CONFLICT (recipe_id, ingredient_id)
        DO UPDATE SET quantity = EXCLUDED.quantity
      )
      SELECT id FROM updated_recipe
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
