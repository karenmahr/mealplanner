import { ButtonLink } from '@/components/ui/ButtonLink';

const benefits = [
  {
    number: '01',
    title: 'Keep recipes together',
    description:
      'Save your go-to meals with ingredients, preparation time, and instructions in one personal collection.',
  },
  {
    number: '02',
    title: 'Cook from what you have',
    description:
      'Search by pantry ingredients to find a recipe before food goes to waste.',
  },
  {
    number: '03',
    title: 'Plan the whole week',
    description:
      'Choose lunch and dinner for every day, then update the plan whenever life changes.',
  },
];

const weekPreview = [
  { day: 'Mon', meal: 'Herb chicken' },
  { day: 'Tue', meal: 'Black bean tacos' },
  { day: 'Wed', meal: 'Garlic salmon' },
];

export default function Home() {
  return (
    <main className="page-shell py-12 sm:py-16 lg:py-20">
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#245A33]">
            Meal Planner
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-[#1F2937] sm:text-6xl">
            Save recipes. Plan meals. Cook with confidence.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Build a personal collection of recipes, make the most of the
            ingredients you already have, and prepare your week one meal at a
            time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/recipes">Explore recipes</ButtonLink>
            <ButtonLink href="/planner" variant="secondary">
              Plan your week
            </ButtonLink>
          </div>
        </div>

        <section
          aria-label="Example weekly meal plan"
          className="rounded-2xl border border-[#245A33]/20 bg-[#edf7ef] p-5 shadow-sm sm:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#245a33]">YOUR WEEK</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#1F2937]">
                A simpler way to decide what&apos;s for dinner.
              </h2>
            </div>
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#245a33] shadow-sm">
              14 meals
            </span>
          </div>
          <div className="mt-6 space-y-3">
            {weekPreview.map((item) => (
              <div
                className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4"
                key={item.day}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#edf7ef] text-sm font-bold text-[#245a33]">
                  {item.day}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Dinner
                  </p>
                  <p className="mt-0.5 font-semibold text-[#1F2937]">
                    {item.meal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="benefits-heading">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#245A33]">
            Built for everyday cooking
          </p>
          <h2
            className="mt-3 font-display text-3xl font-bold text-[#1F2937] sm:text-4xl"
            id="benefits-heading"
          >
            Spend less time deciding and more time cooking.
          </h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              key={benefit.number}
            >
              <span className="text-sm font-bold text-[#245A33]">
                {benefit.number}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-[#1F2937]">
                {benefit.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl bg-[#1F2937] px-6 py-10 text-white sm:mt-20 sm:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold">Ready to plan?</h2>
            <p className="mt-2 leading-7 text-slate-200">
              Browse a recipe, add your own, and build a weekly plan that fits
              your routine.
            </p>
          </div>
          <ButtonLink
            className="w-fit bg-white text-[#1F2937] hover:bg-[#edf7ef]"
            href="/recipes"
          >
            Get started
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
