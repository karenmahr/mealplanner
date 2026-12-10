import PlannerGrid from '@/components/planner/PlannerGrid';
import { auth } from '@/auth';
import { getCatalogRecipes } from '@/lib/recipes-db';
import { getWeeklyMealPlan } from '@/lib/meal-plan-actions';
import {
  getCurrentWeekStartDate,
  isValidWeekStartDate,
} from '@/lib/planner-week';
import { redirect } from 'next/navigation';

type PlannerPageProps = {
  searchParams: Promise<{ week?: string | string[] }>;
};

export default async function PlannerPage({ searchParams }: PlannerPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const { week } = await searchParams;
  const weekStartDate =
    typeof week === 'string' && isValidWeekStartDate(week)
      ? week
      : getCurrentWeekStartDate();

  const [catalogRecipes, planResult] = await Promise.all([
    getCatalogRecipes({ search: null, ingredients: [] }),
    getWeeklyMealPlan(weekStartDate),
  ]);

  if (!planResult.success) {
    throw new Error(planResult.error);
  }

  const recipes = catalogRecipes.map(({ id, title, prepTimeMinutes }) => ({
    id,
    title,
    prepTimeMinutes: prepTimeMinutes ?? 0,
  }));

  return (
    <main className="page-shell py-12 sm:py-16">
      <PlannerGrid
        key={weekStartDate}
        recipes={recipes}
        weekStartDate={weekStartDate}
        initialEntries={planResult.data}
      />
    </main>
  );
}
