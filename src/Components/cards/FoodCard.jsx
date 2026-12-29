"use client";

import React from "react";
import Link from "next/link";
import CartBtn from "../Buttons/CartBtn";

export const FoodCardSkeleton = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg animate-pulse flex flex-col">
      {/* Image Skeleton */}
      <div className="relative h-48 w-full bg-zinc-800">
        <div className="absolute top-3 right-3 h-6 w-16 bg-zinc-700 rounded-full" />
      </div>

      {/* Content Skeleton */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="h-6 w-3/4 bg-zinc-800 rounded mb-2" />
          <div className="h-5 w-20 bg-zinc-800 rounded mb-4" />
        </div>

        {/* Buttons Skeleton */}
        <div className="flex items-center gap-3 mt-auto">
          <div className="h-9 flex-1 bg-zinc-800 rounded-lg" />
          <div className="h-9 flex-1 bg-zinc-700/70 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

const FoodCard = ({ food, onAddToCart }) => {
  const { id, title, foodImg, price, category } = food;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg hover:shadow-orange-500/10 transition-all duration-300 flex flex-col">
      {/* Food Image & Category Badge */}
      <div className="relative h-48 w-full overflow-hidden group">
        <img
          src={foodImg}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          {category}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">
            {title}
          </h3>
          <p className="text-orange-400 font-semibold text-lg mb-4">
            ৳ {price}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-auto">
          <Link
            href={`/foods/${id}`}
            className="flex-1 text-center py-2 px-3 rounded-lg border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-medium text-sm transition-colors"
          >
            View Details
          </Link>

       <CartBtn food={food}></CartBtn>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;