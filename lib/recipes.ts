import 'server-only';

import {
  getCatalogRecipes,
  getRecipeById as getCatalogRecipeById,
  type CatalogRecipe,
} from '@/lib/recipes-db';
import type { Recipe } from '@/types';

// Still used by the planner until the planner reads recipes from the database.
export const demoRecipes: Recipe[] = [
  {
    id: 'lemon-herb-pasta',
    title: 'Lemon Herb Pasta',
    description: 'A bright, simple pasta for busy weeknights.',
    imageUrl:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1200&q=80',
    instructions:
      'Cook the pasta in salted water. Reserve one cup of pasta water. Toss the pasta with olive oil, lemon zest, lemon juice, Parmesan, and fresh herbs. Add reserved pasta water as needed, then season to taste.',
    prepTimeMinutes: 25,
    createdAt: '2026-11-20T00:00:00.000Z',
    userId: null,
    ingredients: [],
  },
];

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
