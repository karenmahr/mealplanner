'use server';

import 'server-only';

import { auth } from '@/auth';
import { sql } from '@/lib/mealplanner-db';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const weekSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value &&
      date.getUTCDay() === 1
    );
  }, 'Week must start on a Monday.');

const assignmentSchema = z.object({
  weekStartDate: weekSchema,
  recipeId: z
    .string()
    .regex(/^[1-9]\d*$/)
    .refine((value) => Number.isSafeInteger(Number(value))),
  dayOfWeek: z.number().int().min(1).max(7),
  mealType: z.enum(['lunch', 'dinner']),
});

export type MealPlanEntry = {
  id: number;
  recipeId: string;
  dayOfWeek: number;
  mealType: 'lunch' | 'dinner';
};

export type ActionResult<T = undefined> =
  { success: true; data: T } | { success: false; error: string };

type EntryRow = {
  id: number;
  recipe_id: number;
  day_of_week: number;
  meal_type: 'lunch' | 'dinner';
};

async function getAuthenticatedUserId(): Promise<number | null> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId || !/^[1-9]\d*$/.test(userId)) return null;

  return Number(userId);
}

export async function getWeeklyMealPlan(
  weekStartDate: string
): Promise<ActionResult<MealPlanEntry[]>> {
  const parsedWeek = weekSchema.safeParse(weekStartDate);
  if (!parsedWeek.success) {
    return { success: false, error: 'Invalid week start date.' };
  }

  try {
    const userId = await getAuthenticatedUserId();
    if (!userId) {
      return { success: false, error: 'You must be signed in.' };
    }

    const rows = (await sql`
      SELECT
        entry.id,
        entry.recipe_id,
        entry.day_of_week,
        entry.meal_type
      FROM meal_plan_entries entry
      INNER JOIN schedule_weeks week
        ON week.id = entry.schedule_week_id
      WHERE week.user_id = ${userId}
        AND week.week_start_date = ${weekStartDate}::date
      ORDER BY entry.day_of_week, entry.meal_type
    `) as EntryRow[];

    return {
      success: true,
      data: rows.map((row) => ({
        id: row.id,
        recipeId: String(row.recipe_id),
        dayOfWeek: row.day_of_week,
        mealType: row.meal_type,
      })),
    };
  } catch (error) {
    console.error('Failed to load meal plan:', error);
    return { success: false, error: 'Could not load the meal plan.' };
  }
}

export async function assignMealPlanEntry(
  input: unknown
): Promise<ActionResult<{ id: number }>> {
  const parsed = assignmentSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'Invalid meal assignment.' };
  }

  try {
    const userId = await getAuthenticatedUserId();
    if (!userId) {
      return { success: false, error: 'You must be signed in.' };
    }

    const { weekStartDate, recipeId, dayOfWeek, mealType } = parsed.data;

    const rows = (await sql`
      WITH valid_recipe AS (
        SELECT id FROM recipe WHERE id = ${Number(recipeId)}
      ),
      target_week AS (
        INSERT INTO schedule_weeks (user_id, week_start_date)
        SELECT ${userId}, ${weekStartDate}::date
        FROM valid_recipe
        ON CONFLICT (user_id, week_start_date)
        DO UPDATE SET week_start_date = EXCLUDED.week_start_date
        RETURNING id
      )
      INSERT INTO meal_plan_entries (
        schedule_week_id, recipe_id, day_of_week, meal_type
      )
      SELECT
        target_week.id,
        valid_recipe.id,
        ${dayOfWeek},
        ${mealType}
      FROM target_week
      CROSS JOIN valid_recipe
      ON CONFLICT (schedule_week_id, day_of_week, meal_type)
      DO UPDATE SET
        recipe_id = EXCLUDED.recipe_id,
        updated_at = NOW()
      RETURNING id
    `) as { id: number }[];

    if (!rows.length) {
      return { success: false, error: 'Recipe not found.' };
    }

    revalidatePath('/planner');
    return { success: true, data: { id: rows[0].id } };
  } catch (error) {
    console.error('Failed to assign meal:', error);
    return { success: false, error: 'Could not save the meal assignment.' };
  }
}

export async function clearMealPlanEntry(
  input: unknown
): Promise<ActionResult> {
  const schema = z.object({
    weekStartDate: weekSchema,
    dayOfWeek: z.number().int().min(1).max(7),
    mealType: z.enum(['lunch', 'dinner']),
  });

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'Invalid meal slot.' };
  }

  try {
    const userId = await getAuthenticatedUserId();
    if (!userId) {
      return { success: false, error: 'You must be signed in.' };
    }

    const { weekStartDate, dayOfWeek, mealType } = parsed.data;

    await sql`
      DELETE FROM meal_plan_entries entry
      USING schedule_weeks week
      WHERE entry.schedule_week_id = week.id
        AND week.user_id = ${userId}
        AND week.week_start_date = ${weekStartDate}::date
        AND entry.day_of_week = ${dayOfWeek}
        AND entry.meal_type = ${mealType}
    `;

    revalidatePath('/planner');
    return { success: true, data: undefined };
  } catch (error) {
    console.error('Failed to clear meal:', error);
    return { success: false, error: 'Could not clear the meal.' };
  }
}
