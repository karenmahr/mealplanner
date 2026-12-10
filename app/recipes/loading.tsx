export default function LoadingRecipes() {
  return (
    <main className="page-shell py-12 sm:py-16">
      <div className="animate-pulse">
        <div className="h-4 w-28 rounded bg-stone-200" />
        <div className="mt-4 h-11 w-48 rounded bg-stone-200" />
        <div className="mt-10 h-44 rounded-2xl bg-stone-200" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="h-96 rounded-2xl bg-stone-200" key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
