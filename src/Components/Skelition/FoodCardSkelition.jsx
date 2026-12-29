export const FoodCardSkeleton = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg animate-pulse flex flex-col">
      {/* Image & Category Badge Skeleton */}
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