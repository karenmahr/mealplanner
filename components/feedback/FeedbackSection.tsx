'use client';

import { useState } from 'react';

import FeedbackForm from './FeedbackForm';
import FeedbackItem from './FeedbackItem';
import StarRating from './StarRating';

type Review = {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
  timestamp: number;
};

export default function FeedbackSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      : 0;

  const sortedReviews = [...reviews].sort((a, b) => b.timestamp - a.timestamp);

  function handleSubmit() {
    if (rating === 0 || !comment.trim()) {
      return;
    }

    const now = new Date();

    const newReview: Review = {
      id: Date.now(),
      author: 'You',
      rating,
      comment: comment.trim(),
      date: now.toLocaleDateString(),
      timestamp: now.getTime(),
    };

    setReviews((currentReviews) => [...currentReviews, newReview]);
    setRating(0);
    setComment('');
  }

  return (
    <section aria-labelledby="feedback-heading" className="mt-10 space-y-8">
      <div>
        <h2
          id="feedback-heading"
          className="font-display text-2xl font-bold text-[#1F2937]"
        >
          Community Reviews
        </h2>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          {reviews.length > 0 ? (
            <>
              <StarRating rating={averageRating} />
              <span className="font-semibold text-[#1F2937]">
                {averageRating.toFixed(1)} / 5
              </span>
              <span className="text-sm text-slate-500">
                ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
              </span>
            </>
          ) : (
            <p className="text-sm text-slate-500">
              No reviews yet. Be the first to share your experience!
            </p>
          )}
        </div>
      </div>

      <FeedbackForm
        rating={rating}
        comment={comment}
        onRatingChange={setRating}
        onCommentChange={setComment}
        onSubmit={handleSubmit}
      />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-[#1F2937]">
          What the community says
        </h3>

        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => (
            <FeedbackItem
              key={review.id}
              author={review.author}
              rating={review.rating}
              comment={review.comment}
              date={review.date}
            />
          ))
        ) : (
          <p className="text-sm text-slate-500">
            Reviews submitted by the community will appear here.
          </p>
        )}
      </div>
    </section>
  );
}
