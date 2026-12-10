type InteractiveStarRatingProps = {
  rating: number;
  onRatingChange: (rating: number) => void;
};

export default function InteractiveStarRating({
  rating,
  onRatingChange,
}: InteractiveStarRatingProps) {
  return (
    <div
      role="group"
      aria-label="Select your recipe rating"
      className="flex gap-2"
    >
      {Array.from({ length: 5 }, (_, index) => {
        const value = index + 1;

        return (
          <button
            key={value}
            type="button"
            onClick={() => onRatingChange(value)}
            aria-label={`${value} out of 5 stars`}
            aria-pressed={rating === value}
            className="text-3xl text-[#7C2D12] transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#245A33] focus:ring-offset-2"
          >
            {value <= rating ? '\u2605' : '\u2606'}
          </button>
        );
      })}
    </div>
  );
}
