
import MealSlot from '@/components/planner/MealSlot';
import type { MealType, PlannerRecipe } from '@/types';

type DayColumnProps = {
  day: string;
  recipes: PlannerRecipe[];
  assignments: Record<string, string | undefined>;
  savingSlots: Record<string, boolean>;
  onAssign: (day: string, mealType: MealType, recipeId: string) => void;
  onClear: (day: string, mealType: MealType) => void;
};

export default function DayColumn({
  day,
  recipes,
  assignments,
  savingSlots,
  onAssign,
  onClear,
}: DayColumnProps) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <h2 className="font-display text-xl font-bold text-[#1F2937]">{day}</h2>
      <div className="mt-4 space-y-3">
        {(['lunch', 'dinner'] as const).map((mealType) => {
          const key = `${day}-${mealType}`;

          return (
            <MealSlot
              day={day}
              key={mealType}
              mealType={mealType}
              onAssign={(recipeId) => onAssign(day, mealType, recipeId)}
              onClear={() => onClear(day, mealType)}
              recipes={recipes}
              selectedRecipeId={assignments[key]}
              isSaving={savingSlots[key]}
            />
          );
        })}
      </div>
    </section>
  );
}
