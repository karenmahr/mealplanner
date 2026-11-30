
import StarRating from "./StarRating";

type FeedbackItemProps = {
    author: string;
    rating: number;
    comment: string;
    date: string;
};

export default function FeedbackItem({
    author,
    rating,
    comment,
    date,
}: FeedbackItemProps) {
    return (
        <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-[#1F2937]">{author}</h3>
                <span className="text-sm text-gray-500">{date}</span>
            </div>

            <div className="mb-3">
                <StarRating rating={rating} />
            </div>

            <p className="text-sm leading-6 text-[#1F2937]">{comment}</p>
        </article>
    );
}
