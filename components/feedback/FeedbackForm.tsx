import InteractiveStarRating from './InteractiveStarRating';

type FeedbackFormProps = {
  rating: number;
  comment: string;
  onRatingChange: (rating: number) => void;
  onCommentChange: (comment: string) => void;
  onSubmit: () => void;
};

export default function FeedbackForm({
  rating,
  comment,
  onRatingChange,
  onCommentChange,
  onSubmit,
}: FeedbackFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h3 className="mb-3 text-lg font-semibold text-[#1F2937]">
          Share your experience
        </h3>

        <p className="mb-2 text-sm text-slate-600">
          How would you rate this recipe?
        </p>

        <InteractiveStarRating
          rating={rating}
          onRatingChange={onRatingChange}
        />
      </div>

      <div>
        <label
          htmlFor="feedback-comment"
          className="mb-2 block text-sm font-medium text-[#1F2937]"
        >
          Your review or cooking tips
        </label>

        <textarea
          id="feedback-comment"
          value={comment}
          onChange={(event) => onCommentChange(event.target.value)}
          placeholder="Tell the community how the recipe turned out..."
          rows={4}
          required
          maxLength={1000}
          className="w-full rounded-lg border border-stone-300 p-3 text-sm text-[#1F2937] outline-none transition focus:border-[#2E6F40] focus:ring-2 focus:ring-[#2E6F40]/20"
        />
      </div>

      <button
        type="submit"
        disabled={rating === 0 || !comment.trim()}
        className="rounded-lg bg-[#2E6F40] px-5 py-3 font-semibold text-white transition hover:bg-[#245a33] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Submit review
      </button>
    </form>
  );
}
