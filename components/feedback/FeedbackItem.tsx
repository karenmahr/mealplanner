import StarRating from './StarRating';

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
    <article className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#1F2937]">{author}</h3>
          <div className="mt-1.5">
            <StarRating rating={rating} />
          </div>
        </div>
        <span className="text-sm text-slate-600">{date}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-[#1F2937]">{comment}</p>
    </article>
  );
}
