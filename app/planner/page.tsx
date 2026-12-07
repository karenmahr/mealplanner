import PlannerGrid from '@/components/planner/PlannerGrid';
import { auth } from '@/auth';
import { getCatalogRecipes } from '@/lib/recipes-db';
import { getWeeklyMealPlan } from '@/lib/meal-plan-actions';
import { redirect } from 'next/navigation';

function getCurrentWeekStartDate() {
  // Use Mexico City time to keep the planner's weekly dates consistent.
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
  }).format(new Date());

  const date = new Date(`${today}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));

  return date.toISOString().slice(0, 10);
}

export default async function PlannerPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login');
  }

  const weekStartDate = getCurrentWeekStartDate();

  const [catalogRecipes, planResult] = await Promise.all([
    getCatalogRecipes({ search: null, ingredients: [] }),
    getWeeklyMealPlan(weekStartDate),
  ]);

  if (!planResult.success) {
    throw new Error(planResult.error);
  }

  const recipes = catalogRecipes.map(
    ({ id, title, prepTimeMinutes }) => ({
      id,
      title,
      prepTimeMinutes: prepTimeMinutes ?? 0,
    })
  );

  return (
    <main className="page-shell py-12 sm:py-16">
      <PlannerGrid
        recipes={recipes}
        weekStartDate={weekStartDate}
        initialEntries={planResult.data}
      />
    </main>
  );
}