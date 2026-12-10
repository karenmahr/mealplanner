import { ButtonLink } from '@/components/ui/ButtonLink';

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
        <ButtonLink className="mt-6" href="/recipes">
          Browse recipes
        </ButtonLink>
      </section>
    </main>
  );
}
