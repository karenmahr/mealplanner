'use client';

import { useState } from 'react';

import DayColumn from '@/components/planner/DayColumn';
import WeekNavigation from '@/components/planner/WeekNavigation';
import {
  assignMealPlanEntry,
  clearMealPlanEntry,
  type MealPlanEntry,
} from '@/lib/meal-plan-actions';
import type { MealType, PlannerAssignment, PlannerRecipe } from '@/types';

type PlannerGridProps = {
  recipes: PlannerRecipe[];
  weekStartDate: string;
  initialEntries: MealPlanEntry[];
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

export default function PlannerGrid({
  recipes,
  weekStartDate,
  initialEntries,
}: PlannerGridProps) {
  const [assignments, setAssignments] = useState<PlannerAssignment>(() =>
    Object.fromEntries(
      initialEntries.map((entry) => [
        `${days[entry.dayOfWeek - 1]}-${entry.mealType}`,
        entry.recipeId,
      ])
    )
  );

  const [announcement, setAnnouncement] = useState('');
  const [savingSlots, setSavingSlots] = useState<Record<string, boolean>>({});

  async function assignRecipe(
    day: string,
    mealType: MealType,
    recipeId: string
  ) {
    const recipe = recipes.find((item) => item.id === recipeId);
    const dayOfWeek = days.indexOf(day) + 1;
    const key = `${day}-${mealType}`;

    if (!recipe || dayOfWeek < 1 || savingSlots[key]) return;

    setSavingSlots((current) => ({ ...current, [key]: true }));

    try {
      const result = await assignMealPlanEntry({
        weekStartDate,
        recipeId,
        dayOfWeek,
        mealType,
      });

      if (!result.success) {
        setAnnouncement(result.error);
        return;
      }

      setAssignments((current) => ({
        ...current,
        [key]: recipeId,
      }));

      setAnnouncement(`${recipe.title} planned for ${day} ${mealType}.`);
    } catch {
      setAnnouncement('Unable to save this meal. Please try again.');
    } finally {
      setSavingSlots((current) => ({ ...current, [key]: false }));
    }
  }

  async function clearRecipe(day: string, mealType: MealType) {
    const dayOfWeek = days.indexOf(day) + 1;
    const key = `${day}-${mealType}`;

    if (dayOfWeek < 1 || savingSlots[key]) return;

    setSavingSlots((current) => ({ ...current, [key]: true }));

    try {
      const result = await clearMealPlanEntry({
        weekStartDate,
        dayOfWeek,
        mealType,
      });

      if (!result.success) {
        setAnnouncement(result.error);
        return;
      }

      setAssignments((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });

      setAnnouncement(`${day} ${mealType} cleared.`);
    } catch {
      setAnnouncement('Unable to clear this meal. Please try again.');
    } finally {
      setSavingSlots((current) => ({ ...current, [key]: false }));
    }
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
        <p className="rounded-full border border-[#2E6F40]/20 bg-[#edf7ef] px-3 py-1.5 text-sm font-semibold text-[#245a33]">
          {days.length * 2} meal slots
        </p>
      </div>

      <WeekNavigation weekStartDate={weekStartDate} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {days.map((day) => (
          <DayColumn
            assignments={assignments}
            day={day}
            key={day}
            onAssign={assignRecipe}
            onClear={clearRecipe}
            recipes={recipes}
            savingSlots={savingSlots}
          />
        ))}
      </div>
    </section>
  );
}
