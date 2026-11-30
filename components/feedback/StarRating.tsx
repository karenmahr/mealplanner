
type StarRatingProps = {
    rating: number;
};

export default function StarRating({ rating }: StarRatingProps) {
    const normalizedRating = Math.min(5, Math.max(0, Math.round(rating)));

    return (
        <span
            role="img"
            aria-label={`${normalizedRating} out of 5 stars`}
            className="inline-flex gap-1 text-[#E07A5F]"
        >
            {Array.from({ length: 5 }, (_, index) => (
                <span key={index} aria-hidden="true">
                    {index < normalizedRating ? "★" : "☆"}
                </span>
            ))}
        </span>
    );
}
