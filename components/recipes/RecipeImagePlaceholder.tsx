type RecipeImagePlaceholderProps = {
  className: string;
};

// Keeps recipes without an optional photo intentional instead of showing a blank area.
export default function RecipeImagePlaceholder({
  className,
}: RecipeImagePlaceholderProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 bg-[#edf7ef] p-6 text-center text-[#245a33] ${className}`}
      role="img"
      aria-label="Recipe image coming soon"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="40"
        viewBox="0 0 48 48"
        width="40"
      >
        <path
          d="M8 18h32M12 18v18a4 4 0 004 4h16a4 4 0 004-4V18M16 12h16"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
        <path
          d="M19 29h10"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <p className="text-sm font-semibold">Recipe image coming soon</p>
    </div>
  );
}
