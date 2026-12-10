'use client';

import { useActionState, useState } from 'react';

import type { RecipeFormState } from '@/lib/recipe-actions';
import type { RecipeIngredient, RecipeInput } from '@/types';
import { Button } from '@/components/ui/Button';
import { ButtonLink } from '@/components/ui/ButtonLink';

type RecipeFormProps = {
  action: (
    prevState: RecipeFormState,
    formData: FormData
  ) => Promise<RecipeFormState>;
  initialValues?: RecipeInput;
  mode: 'create' | 'edit';
  cancelHref: string;
};

const emptyRecipe: RecipeInput = {
  title: '',
  description: '',
  imageUrl: '',
  instructions: '',
  prepTimeMinutes: 30,
  ingredients: [],
};

export default function RecipeForm({
  action,
  initialValues,
  mode,
  cancelHref,
}: RecipeFormProps) {
  const [state, formAction, isPending] = useActionState(action, {});
  const initial = initialValues ?? emptyRecipe;
  // After a failed save, show what the user typed instead of the starting values.
  const values = state.values ?? {
    title: initial.title,
    description: initial.description,
    imageUrl: initial.imageUrl,
    instructions: initial.instructions,
    prepTimeMinutes: String(initial.prepTimeMinutes),
    ingredients: JSON.stringify(initial.ingredients),
  };
  const errors = state.fieldErrors ?? {};
  const submitLabel = mode === 'create' ? 'Create recipe' : 'Save changes';

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
      // Remount the fields when an error comes back so they show the returned values.
      key={JSON.stringify(state.values ?? null)}
    >
      <div>
        <h1 className="font-display text-3xl font-bold text-[#1F2937]">
          {mode === 'create' ? 'Create a recipe' : 'Edit recipe'}
        </h1>
        <p className="mt-2 text-slate-600">
          Add the details needed to make this recipe again.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Recipe title"
          name="title"
          required
          defaultValue={values.title}
          error={errors.title}
        />
        <Field
          label="Preparation time (minutes)"
          min="1"
          name="prepTimeMinutes"
          required
          type="number"
          defaultValue={values.prepTimeMinutes}
          error={errors.prepTimeMinutes}
        />
      </div>

      <Field
        label="Short description"
        name="description"
        required
        defaultValue={values.description}
        error={errors.description}
      />
      <Field
        label="Image URL"
        name="imageUrl"
        type="url"
        defaultValue={values.imageUrl}
        error={errors.imageUrl}
        helpText="Optional. Paste an image link from images.unsplash.com."
      />
      <IngredientFields
        defaultValue={values.ingredients}
        error={errors.ingredients}
      />
      <Field
        label="Instructions"
        name="instructions"
        required
        defaultValue={values.instructions}
        error={errors.instructions}
        multiline
      />

      {state.message ? (
        <p
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <Button disabled={isPending} type="submit">
          {isPending ? 'Saving...' : submitLabel}
        </Button>
        <ButtonLink href={cancelHref} variant="secondary">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}

type IngredientFieldsProps = {
  defaultValue?: string;
  error?: string;
};

function IngredientFields({ defaultValue, error }: IngredientFieldsProps) {
  const initialIngredients = parseIngredients(defaultValue);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>(
    initialIngredients.length > 0
      ? initialIngredients
      : [{ name: '', quantity: '' }]
  );

  function updateIngredient(
    index: number,
    field: keyof RecipeIngredient,
    value: string
  ) {
    setIngredients((current) =>
      current.map((ingredient, currentIndex) =>
        currentIndex === index ? { ...ingredient, [field]: value } : ingredient
      )
    );
  }

  function addIngredient() {
    setIngredients((current) => [...current, { name: '', quantity: '' }]);
  }

  function removeIngredient(index: number) {
    setIngredients((current) =>
      current.filter((_, currentIndex) => currentIndex !== index)
    );
  }

  return (
    <fieldset>
      <legend className="font-semibold text-[#1F2937]">
        Ingredients <span aria-hidden="true">*</span>
      </legend>
      <p className="mt-2 text-sm text-slate-500">
        Add each ingredient and the amount needed for this recipe.
      </p>
      <input
        name="ingredients"
        type="hidden"
        value={JSON.stringify(ingredients)}
      />
      <div className="mt-3 space-y-3">
        {ingredients.map((ingredient, index) => (
          <div
            className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.65fr)_auto]"
            key={index}
          >
            <label className="sr-only" htmlFor={`ingredient-name-${index}`}>
              Ingredient name {index + 1}
            </label>
            <input
              className={inputClassName}
              id={`ingredient-name-${index}`}
              onChange={(event) =>
                updateIngredient(index, 'name', event.target.value)
              }
              placeholder="Ingredient"
              required
              type="text"
              value={ingredient.name}
            />
            <label className="sr-only" htmlFor={`ingredient-quantity-${index}`}>
              Quantity for ingredient {index + 1}
            </label>
            <input
              className={inputClassName}
              id={`ingredient-quantity-${index}`}
              onChange={(event) =>
                updateIngredient(index, 'quantity', event.target.value)
              }
              placeholder="Amount (e.g. 1 cup)"
              required
              type="text"
              value={ingredient.quantity}
            />
            {ingredients.length > 1 ? (
              <Button
                aria-label={`Remove ingredient ${index + 1}`}
                className="px-3"
                onClick={() => removeIngredient(index)}
                type="button"
                variant="danger-outline"
              >
                Remove
              </Button>
            ) : null}
          </div>
        ))}
      </div>
      <Button
        className="mt-3"
        onClick={addIngredient}
        type="button"
        variant="secondary"
      >
        Add ingredient
      </Button>
      {error ? (
        <p className="mt-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function parseIngredients(value?: string): RecipeIngredient[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (ingredient): ingredient is RecipeIngredient =>
        typeof ingredient?.name === 'string' &&
        typeof ingredient?.quantity === 'string'
    );
  } catch {
    return [];
  }
}

const inputClassName =
  'w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2E6F40] focus:ring-2 focus:ring-[#2E6F40]/20';

type FieldProps = {
  defaultValue?: number | string;
  error?: string;
  helpText?: string;
  label: string;
  min?: string;
  multiline?: boolean;
  name: string;
  required?: boolean;
  type?: 'number' | 'text' | 'url';
};

function Field({
  defaultValue,
  error,
  helpText,
  label,
  min,
  multiline = false,
  name,
  required = false,
  type = 'text',
}: FieldProps) {
  const fieldId = `recipe-${name}`;
  const errorId = `${fieldId}-error`;
  const describedBy = error ? errorId : undefined;
  const className = `mt-2 ${inputClassName}`;

  return (
    <div>
      <label className="font-semibold text-[#1F2937]" htmlFor={fieldId}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {multiline ? (
        <textarea
          className={`${className} min-h-40 resize-y`}
          defaultValue={String(defaultValue ?? '')}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          id={fieldId}
          name={name}
          required={required}
        />
      ) : (
        <input
          className={className}
          defaultValue={defaultValue}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          id={fieldId}
          min={min}
          name={name}
          required={required}
          type={type}
        />
      )}
      {error ? (
        <p className="mt-2 text-sm text-red-700" id={errorId}>
          {error}
        </p>
      ) : null}
      {helpText ? (
        <p className="mt-2 text-sm text-slate-500">{helpText}</p>
      ) : null}
    </div>
  );
}
