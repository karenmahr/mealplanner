import type { MealType, PlannerRecipe } from '@/types';

type MealSlotProps = {
  day: string;
  mealType: MealType;
  recipes: PlannerRecipe[];
  selectedRecipeId?: string;
  isSaving: boolean;
  onAssign: (recipeId: string) => void;
  onClear: () => void;
};

const mealLabels: Record<MealType, string> = {
  lunch: 'Lunch',
  dinner: 'Dinner',
};

export default function MealSlot({
  day,
  mealType,
  recipes,
  selectedRecipeId,
  isSaving,
  onAssign,
  onClear,
}: MealSlotProps) {
  const selectedRecipe = recipes.find(
    (recipe) => recipe.id === selectedRecipeId
  );
  const slotId = `${day.toLowerCase()}-${mealType}`;
  const isAssigned = Boolean(selectedRecipe);

  return (
    <section
      aria-label={`${day} ${mealLabels[mealType]}`}
      className={`rounded-xl border p-4 ${
        isAssigned
          ? 'border-[#2E6F40]/30 bg-[#edf7ef]'
          : 'border-dashed border-stone-300 bg-stone-50'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#1F2937]">
          {mealLabels[mealType]}
        </p>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            isAssigned
              ? 'bg-[#2E6F40] text-white'
              : 'bg-stone-200 text-stone-700'
          }`}
        >
          {isSaving ? 'Saving...' : isAssigned ? 'Planned' : 'Open'}
        </span>
      </div>

      {selectedRecipe ? (
        <div className="mt-4">
          <p className="font-semibold text-[#1F2937]">{selectedRecipe.title}</p>
          <p className="mt-1 text-sm text-slate-600">
            {selectedRecipe.prepTimeMinutes} min preparation
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Choose a recipe to plan this meal.
        </p>
      )}

      <label className="sr-only" htmlFor={slotId}>
        {isAssigned
          ? `Replace ${day} ${mealLabels[mealType]}`
          : `Choose ${day} ${mealLabels[mealType]}`}
      </label>
      <select
        className="mt-4 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-[#1F2937] focus:border-[#2E6F40] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]/30 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSaving}
        id={slotId}
        onChange={(event) => {
          if (event.target.value) onAssign(event.target.value);
        }}
        value={selectedRecipeId ?? ''}
      >
        <option value="">
          {isAssigned ? 'Change recipe' : 'Choose a recipe'}
        </option>
        {recipes.map((recipe) => (
          <option key={recipe.id} value={recipe.id}>
            {recipe.title}
          </option>
        ))}
      </select>

      {selectedRecipe ? (
        <button
          className="mt-3 text-sm font-semibold text-[#2E6F40] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSaving}
          onClick={onClear}
          type="button"
        >
          {isSaving ? 'Saving...' : 'Clear meal'}
        </button>
      ) : null}
    </section>
  );
}
