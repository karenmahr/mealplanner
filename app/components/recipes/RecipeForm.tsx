'use client';

import { useActionState } from 'react';

import type { RecipeFormState } from '@/lib/recipe-actions';
import type { RecipeInput } from '@/types';

type RecipeFormProps = {
  action: (
    prevState: RecipeFormState,
    formData: FormData
  ) => Promise<RecipeFormState>;
  initialValues?: RecipeInput;
  mode: 'create' | 'edit';
};

const emptyRecipe: RecipeInput = {
  title: '',
  description: '',
  imageUrl: '',
  instructions: '',
  prepTimeMinutes: 30,
};

export default function RecipeForm({
  action,
  initialValues,
  mode,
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

      <button
        className="rounded-lg bg-[#2E6F40] px-5 py-3 font-semibold text-white transition hover:bg-[#245a33] focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}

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
  const className =
    'mt-2 w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2E6F40] focus:ring-2 focus:ring-[#2E6F40]/20';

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
