'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import type { CatalogRecipe } from '@/lib/recipes-db';

// Same limits the API checks in parseRecipeSearch, so users see the problem before a 400.
const MAX_INGREDIENTS = 10;
const MAX_INGREDIENT_LENGTH = 50;
const INGREDIENT_PATTERN = /^[a-z][a-z '-]*$/;

type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; recipes: CatalogRecipe[] };

export default function IngredientSearch() {
  const [tags, setTags] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [inputError, setInputError] = useState('');
  const [result, setResult] = useState<SearchState>({ status: 'idle' });

  // Keeps the last request so a newer search can cancel it.
  // That way a slow response can't overwrite newer results.
  const requestRef = useRef<AbortController | null>(null);

  // Cancel any request still running if the component goes away.
  useEffect(() => () => requestRef.current?.abort(), []);

  async function search(nextTags: string[]) {
    requestRef.current?.abort();

    if (nextTags.length === 0) {
      setResult({ status: 'idle' });
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    const query = encodeURIComponent(nextTags.join(','));
    setResult({ status: 'loading' });

    try {
      const response = await fetch(`/api/recipes?ingredients=${query}`, {
        signal: controller.signal,
      });
      const data = await response.json();

      if (!response.ok) {
        setResult({
          status: 'error',
          message: data.error ?? 'Something went wrong. Please try again.',
        });
        return;
      }
      setResult({ status: 'done', recipes: data.recipes });
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error('Ingredient search failed', error);
      setResult({
        status: 'error',
        message: 'Could not reach the server. Please try again.',
      });
    }
  }

  function updateTags(nextTags: string[]) {
    setTags(nextTags);
    search(nextTags);
  }

  function addTag(raw: string) {
    const name = raw.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!name) return;

    if (tags.includes(name)) {
      setText('');
      return;
    }
    if (tags.length >= MAX_INGREDIENTS) {
      setInputError(
        `You can search with up to ${MAX_INGREDIENTS} ingredients.`
      );
      return;
    }
    if (name.length > MAX_INGREDIENT_LENGTH) {
      setInputError(
        `Each ingredient must be ${MAX_INGREDIENT_LENGTH} characters or less.`
      );
      return;
    }
    if (!INGREDIENT_PATTERN.test(name)) {
      setInputError(
        'Ingredients can only contain letters, spaces, hyphens, and apostrophes.'
      );
      return;
    }

    updateTags([...tags, name]);
    setText('');
    setInputError('');
  }

  function removeTag(name: string) {
    updateTags(tags.filter((tag) => tag !== name));
    setInputError('');
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTag(text);
    } else if (event.key === 'Backspace' && text === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  }

  return (
    <section
      aria-labelledby="ingredient-search-heading"
      className="mb-10 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2
        className="font-display text-2xl font-bold text-[#1F2937]"
        id="ingredient-search-heading"
      >
        Search by ingredient
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Type what you have in your pantry and press Enter or a comma after each
        one.
      </p>

      <label className="sr-only" htmlFor="ingredient-input">
        Add an ingredient
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 py-2 focus-within:border-[#2E6F40] focus-within:ring-2 focus-within:ring-[#2E6F40]/30">
        <ul aria-label="Selected ingredients" className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              className="flex items-center gap-1 rounded-full bg-[#edf7ef] py-1 pl-3 pr-1 text-sm font-semibold text-[#245A33]"
              key={tag}
            >
              {tag}
              <button
                aria-label={`Remove ${tag}`}
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#2E6F40]/15 focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                onClick={() => removeTag(tag)}
                type="button"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
        <input
          aria-describedby={inputError ? 'ingredient-error' : undefined}
          aria-invalid={inputError ? true : undefined}
          className="min-w-40 flex-1 border-0 bg-transparent py-1 text-sm text-[#1F2937] focus:outline-none"
          id="ingredient-input"
          onBlur={() => addTag(text)}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length ? 'Add another' : 'e.g. chicken, rice'}
          type="text"
          value={text}
        />
      </div>
      {inputError ? (
        <p className="mt-2 text-sm text-red-700" id="ingredient-error">
          {inputError}
        </p>
      ) : null}

      <div aria-live="polite" className="mt-6">
        {result.status === 'loading' ? (
          <p className="text-sm text-slate-600">Searching…</p>
        ) : null}

        {result.status === 'error' ? (
          <p className="text-sm text-red-700">{result.message}</p>
        ) : null}

        {result.status === 'done' && result.recipes.length === 0 ? (
          <p className="text-sm text-slate-600">
            No recipes use all of those ingredients. Try removing one.
          </p>
        ) : null}

        {result.status === 'done' && result.recipes.length > 0 ? (
          <>
            <p className="text-sm font-semibold text-[#1F2937]">
              {result.recipes.length}{' '}
              {result.recipes.length === 1 ? 'recipe' : 'recipes'} found
            </p>
            <ul className="mt-3 grid gap-4 md:grid-cols-2">
              {result.recipes.map((recipe) => (
                <li
                  className="rounded-xl border border-stone-200 p-4"
                  key={recipe.id}
                >
                  <h3 className="font-semibold text-[#1F2937]">
                    <Link
                      className="underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                      href={`/recipes/${recipe.id}`}
                    >
                      {recipe.title}
                    </Link>
                  </h3>
                  {recipe.prepTimeMinutes ? (
                    <p className="mt-1 text-sm text-[#245A33]">
                      {recipe.prepTimeMinutes} minutes
                    </p>
                  ) : null}
                  {recipe.description ? (
                    <p className="mt-2 text-sm text-slate-600">
                      {recipe.description}
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs text-slate-600">
                    {recipe.ingredients.map((item) => item.name).join(', ')}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}
