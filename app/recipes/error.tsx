'use client';

type RecipesErrorProps = {
  retry: () => void;
};

export default function RecipesError({ retry }: RecipesErrorProps) {
  return (
    <main className="page-shell py-12 sm:py-16">
      <section className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h1 className="font-display text-3xl font-bold text-[#1F2937]">
          We could not load the recipes
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-slate-700">
          Please try again. If the problem continues, come back in a few
          minutes.
        </p>
        <button
          className="button-base button-primary mt-6"
          onClick={retry}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
