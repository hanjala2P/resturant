'use client';

import ReviewCard, { ReviewCardSkeleton } from '@/Components/cards/ReviewCard';
import React, { useEffect, useState } from 'react';



const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  

  useEffect(() => {
    fetch('https://taxi-kitchen-api.vercel.app/api/v1/reviews')
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.reviews ?? [];
        setReviews(list);
      })
      .catch((err) => {
        console.error('Failed to load reviews:', err);
        setReviews([]);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div>
      <h2 className="font-medium text-2xl">
        Total <span className="text-amber-500">{isLoading ? '...' : reviews.length}</span> reviews found
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-5 gap-5">
        {isLoading
          ? Array.from({ length: 6 }).map((_, idx) => <ReviewCardSkeleton key={idx} />)
          : reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
      </div>
    </div>
  );
};

export default Reviews;