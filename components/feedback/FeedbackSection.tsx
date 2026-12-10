'use client';

import { useState } from 'react';
import FeedbackForm from './FeedbackForm';
import FeedbackItem from './FeedbackItem';
import StarRating from './StarRating';
import type { FeedbackRecord } from '@/lib/feedback-db';

type FeedbackSectionProps = {
  recipeId: string;
  initialReviews: FeedbackRecord[];
  isAuthenticated: boolean;
};

export default function FeedbackSection({
  recipeId,
  initialReviews,
  isAuthenticated,
}: FeedbackSectionProps) {
  const [reviews, setReviews] = useState<FeedbackRecord[]>(initialReviews);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const sortedReviews = [...reviews].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );

  return (
    <section className="mt-12">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Community Feedback</h2>

        <div className="mt-3 flex items-center gap-3">
          <StarRating rating={averageRating} />
          <span className="text-sm text-gray-600">
            {averageRating.toFixed(1)} ({reviews.length}{' '}
            {reviews.length === 1 ? 'review' : 'reviews'})
          </span>
        </div>
      </div>

      {isAuthenticated ? (
        <FeedbackForm
          recipeId={recipeId}
          rating={rating}
          comment={comment}
          onRatingChange={setRating}
          onCommentChange={setComment}
          onReviewSaved={(savedReview) => {
            setReviews((currentReviews) => {
              const existingReview = currentReviews.some(
                (review) => review.id === savedReview.id
              );

              if (existingReview) {
                return currentReviews.map((review) =>
                  review.id === savedReview.id ? savedReview : review
                );
              }

              return [savedReview, ...currentReviews];
            });

            setRating(0);
            setComment('');
          }}
        />
      ) : (
        <p className="mb-8 text-sm text-gray-600">
          Please{' '}
          <a href="/login" className="font-semibold underline">
            sign in
          </a>{' '}
          to leave a review.
        </p>
      )}

      <div className="mt-4 space-y-4">
        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => (
            <FeedbackItem
              key={review.id}
              author={review.author}
              rating={review.rating}
              comment={review.comment}
              date={new Date(review.createdAt).toLocaleDateString()}
            />
          ))
        ) : (
          <p className="text-sm text-gray-600">
            No reviews yet. Be the first to share your experience!
          </p>
        )}
      </div>
    </section>
  );
}
