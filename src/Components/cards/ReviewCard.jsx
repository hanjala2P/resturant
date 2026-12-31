"use client";

import Image from "next/image";
import React, { useState } from "react";

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const ReviewCardSkeleton = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg animate-pulse flex flex-col justify-between gap-4">
      {/* Header Skeleton */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-full bg-zinc-800 shrink-0" />
          <div className="space-y-2 flex-1">
            <div className="h-3.5 w-32 bg-zinc-800 rounded" />
            <div className="h-3 w-40 bg-zinc-800/80 rounded" />
          </div>
        </div>
        <div className="h-4 w-20 bg-zinc-800 rounded shrink-0" />
      </div>

      {/* Review Body Skeleton */}
      <div className="space-y-2">
        <div className="h-3.5 w-full bg-zinc-800 rounded" />
        <div className="h-3.5 w-11/12 bg-zinc-800 rounded" />
        <div className="h-3.5 w-4/5 bg-zinc-800/80 rounded" />
      </div>

      {/* Footer Skeleton (Date + Like Button) */}
      <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
        <div className="h-3.5 w-24 bg-zinc-800 rounded" />
        <div className="h-8 w-16 bg-zinc-800 rounded-lg" />
      </div>
    </div>
  );
};

const ReviewCard = ({ review, currentUserEmail = "", onToggleLike }) => {
  const { id, user, email, photo, rating = 0, review: text, likes = [], date } = review;

  const [localLikes, setLocalLikes] = useState(likes);

  const isLiked = currentUserEmail ? localLikes.includes(currentUserEmail) : false;

  const handleLike = () => {
    if (onToggleLike) {
      onToggleLike(id);
      return;
    }

    const key = currentUserEmail || "guest@local";
    setLocalLikes((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  return (
    <article className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 shadow-lg hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4">
      {/* Header: User Info + Rating */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Image
            src={photo}
            alt={user}
            width={56}
            height={56}
            className="w-11 h-11 rounded-full object-cover border border-zinc-700 shrink-0"
           
          />
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white truncate">{user}</h3>
            <p className="text-xs text-zinc-400 truncate">{email}</p>
          </div>
        </div>

        {/* Stars */}
        <div
          className="flex items-center gap-0.5 text-orange-400 shrink-0"
          aria-label={`${rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <span
              key={idx}
              className={idx < rating ? "text-orange-400" : "text-zinc-700"}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      {/* Review Body */}
      <p className="text-sm text-zinc-200 leading-relaxed">{text}</p>

      {/* Footer: Date + Like Button */}
      <div className="flex items-center justify-between pt-3 border-t border-zinc-800 text-xs text-zinc-400">
        <span>{formatDate(date)}</span>

        <button
          type="button"
          onClick={handleLike}
          aria-pressed={isLiked}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
            isLiked
              ? "bg-orange-500/15 border-orange-500 text-orange-400"
              : "bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-orange-500/60 hover:text-orange-300"
          }`}
        >
          <span>{isLiked ? "♥" : "♡"}</span>
          <span>{localLikes.length}</span>
        </button>
      </div>
    </article>
  );
};

export default ReviewCard;