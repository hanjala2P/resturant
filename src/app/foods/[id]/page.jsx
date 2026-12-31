import React from "react";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";

const getFoodPayload = async (id) => {
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) return null;

  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return null;

  const data = await res.json();
  const payload = data?.details ?? data?.food ?? data ?? null;

  if (!payload || (typeof payload === "object" && Object.keys(payload).length === 0)) {
    return null;
  }

  return payload;
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const food = await getFoodPayload(id);
  const title = food?.title || food?.strMeal || `Food #${id}`;

  return {
    title,
  };
}

const Page = async ({ params }) => {
  const { id } = await params;
  const food = await getFoodPayload(id);

  if (!food) {
    redirect("/foods");
  }

  const title = food.title || food.strMeal || `Food #${id}`;
  const foodImg = food.foodImg || food.strMealThumb || "";
  const category = food.category || food.strCategory || "Food";
  const area = food.area || food.strArea;
  const price = food.price ?? 0;
  const instructions = food.instructions || food.strInstructions;
  const youtubeUrl = food.youtube || food.strYoutube;

  return (
    <div className="min-h-screen bg-zinc-950 text-white py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/foods"
          className="inline-flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300 mb-6"
        >
          ← Back to Foods
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
          <div className="relative h-72 md:h-96 rounded-xl overflow-hidden bg-zinc-800">
            {foodImg ? (
              <Image
                src={foodImg}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-500">
                No Image
              </div>
            )}
            <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {category}
            </span>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                <span>ID: #{id}</span>
                {area && <span>• {area}</span>}
              </div>

              <h1 className="text-3xl font-bold text-white mb-3">{title}</h1>

              <p className="text-2xl font-bold text-orange-400 mb-6">
                ৳ {price}
              </p>

              {instructions && (
                <div className="mb-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Preparation / Notes
                  </h2>
                  <p className="text-zinc-300 text-sm leading-relaxed max-h-52 overflow-y-auto pr-1">
                    {instructions}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800">
              <button className="w-full text-center bg-amber-500 py-2 rounded-2xl">
                Buy Now
              </button>
              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-orange-500 text-zinc-200 text-sm font-medium transition-colors"
                >
                  Watch Recipe
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;