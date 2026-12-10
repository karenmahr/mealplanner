export type RecipeIngredient = {
  name: string;
  quantity: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  instructions: string;
  prepTimeMinutes: number;
  createdAt: string;
  userId: string | null;
  ingredients: RecipeIngredient[];
};

export type RecipeInput = Omit<Recipe, 'id' | 'createdAt' | 'userId'>;

export type PlannerRecipe = Pick<Recipe, 'id' | 'title' | 'prepTimeMinutes'>;

export type MealType = 'lunch' | 'dinner';

export type PlannerAssignment = Record<string, string | undefined>;
