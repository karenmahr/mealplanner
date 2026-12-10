import 'server-only';

import {
  getCatalogRecipes,
  getRecipeById as getCatalogRecipeById,
  type CatalogRecipe,
} from '@/lib/recipes-db';
import type { Recipe } from '@/types';

// The database allows empty description, image, and prep time; the UI expects plain values.
function toRecipe(recipe: CatalogRecipe): Recipe {
  return {
    id: recipe.id,
    title: recipe.title,
    description: recipe.description ?? '',
    imageUrl: recipe.imageUrl ?? '',
    instructions: recipe.instructions,
    prepTimeMinutes: recipe.prepTimeMinutes ?? 0,
    createdAt: recipe.createdAt,
    userId: recipe.userId,
    ingredients: recipe.ingredients,
  };
}

export async function getRecipes(): Promise<Recipe[]> {
  const recipes = await getCatalogRecipes({ search: null, ingredients: [] });
  return recipes.map(toRecipe);
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const recipe = await getCatalogRecipeById(id);
  return recipe ? toRecipe(recipe) : null;
}
