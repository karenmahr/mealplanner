'use client';

import { useState } from 'react';

import DayColumn from '@/components/planner/DayColumn';
import type { MealType, PlannerAssignment, PlannerRecipe } from '@/types';

type PlannerGridProps = {
  recipes: PlannerRecipe[];
};

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function PlannerGrid({ recipes }: PlannerGridProps) {
  const [assignments, setAssignments] = useState<PlannerAssignment>({});
  const [announcement, setAnnouncement] = useState('');

  function assignRecipe(day: string, mealType: MealType, recipeId: string) {
    const recipe = recipes.find((item) => item.id === recipeId);
    if (!recipe) return;

    setAssignments((current) => ({
      ...current,
      [`${day}-${mealType}`]: recipeId,
    }));
    setAnnouncement(`${recipe.title} planned for ${day} ${mealType}.`);
  }

  function clearRecipe(day: string, mealType: MealType) {
    setAssignments((current) => {
      const next = { ...current };
      delete next[`${day}-${mealType}`];
      return next;
    });
    setAnnouncement(`${day} ${mealType} cleared.`);
  }

  if (!recipes.length) {
    return (
      <section className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-[#1F2937]">
          No recipes available yet
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-slate-600">
          Add a recipe to your collection before planning your meals for the
          week.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="planner-heading">
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#2E6F40]">
            Your week
          </p>
          <h1
            className="font-display mt-2 text-4xl font-bold text-[#1F2937]"
            id="planner-heading"
          >
            Weekly meal planner
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Plan one lunch and one dinner for every day. You can replace or
            clear a meal at any time.
          </p>
        </div>
        <p className="rounded-lg bg-[#E07A5F]/15 px-3 py-2 text-sm font-semibold text-[#1F2937]">
          {days.length * 2} meal slots
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
        {days.map((day) => (
          <DayColumn
            assignments={assignments}
            day={day}
            key={day}
            onAssign={assignRecipe}
            onClear={clearRecipe}
            recipes={recipes}
          />
        ))}
      </div>
    </section>
  );
}
