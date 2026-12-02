import PlannerGrid from '@/components/planner/PlannerGrid';
import { demoRecipes } from '@/lib/recipes';

export default function PlannerPage() {
  const recipes = demoRecipes.map(({ id, title, prepTimeMinutes }) => ({
    id,
    title,
    prepTimeMinutes,
  }));

  return (
    <main className="page-shell py-12 sm:py-16">
      <PlannerGrid recipes={recipes} />
    </main>
  );
}
