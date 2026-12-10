import Link from 'next/link';

export default function RecipeNotFound() {
  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <section className="rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-3xl font-bold text-[#1F2937]">
          Recipe not found
        </h1>
        <p className="mt-3 text-slate-600">
          This recipe may have been deleted or the link is incorrect.
        </p>
        <Link
          className="mt-6 inline-flex rounded-lg bg-[#2E6F40] px-5 py-3 font-semibold text-white transition hover:bg-[#245a33] focus:outline-none focus:ring-2 focus:ring-[#2E6F40] focus:ring-offset-2"
          href="/recipes"
        >
          Browse recipes
        </Link>
      </section>
    </main>
  );
}
