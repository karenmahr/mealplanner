'use client';

type PlannerErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function PlannerError({ retry }: PlannerErrorProps) {
  return (
    <main className="page-shell py-12 sm:py-16">
      <section className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h1 className="font-display text-3xl font-bold text-[#1F2937]">
          We could not load your planner
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-slate-700">
          Please try again. If the problem continues, return to your recipes and
          try later.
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
