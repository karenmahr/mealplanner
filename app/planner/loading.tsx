export default function LoadingPlanner() {
  return (
    <main className="page-shell py-12 sm:py-16">
      <div className="animate-pulse">
        <div className="h-4 w-24 rounded bg-stone-200" />
        <div className="mt-4 h-11 w-72 rounded bg-stone-200" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-7">
          {Array.from({ length: 7 }, (_, index) => (
            <div className="h-80 rounded-2xl bg-stone-200" key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
