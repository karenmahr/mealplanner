
'use client';

import { useState } from 'react';
import { submitFeedback } from '@/lib/feedback-actions';
import InteractiveStarRating from './InteractiveStarRating';

type SavedFeedback = {
  id: number;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
};

type FeedbackFormProps = {
  recipeId: string;
  rating: number;
  comment: string;
  onRatingChange: (rating: number) => void;
  onCommentChange: (comment: string) => void;
  onReviewSaved: (review: SavedFeedback) => void;
};

export default function FeedbackForm({
  recipeId,
  rating,
  comment,
  onRatingChange,
  onCommentChange,
  onReviewSaved,
}: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting || rating === 0 || !comment.trim()) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const result = await submitFeedback({
        recipeId,
        rating,
        comment,
      });

      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }

      onReviewSaved(result.feedback);
      setSuccessMessage('Your review has been saved successfully.');
    } catch {
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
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
          disabled={isSubmitting}
          className="w-full rounded-lg border border-stone-300 p-3 text-sm text-[#1F2937] outline-none transition focus:border-[#2E6F40] focus:ring-2 focus:ring-[#2E6F40]/20 disabled:opacity-60"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p role="status" className="text-sm text-green-700">
          {successMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || rating === 0 || !comment.trim()}
        className="rounded-lg bg-[#2E6F40] px-5 py-3 font-semibold text-white transition hover:bg-[#245a33] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? 'Saving review...' : 'Submit review'}
      </button>
    </form>
  );
}
