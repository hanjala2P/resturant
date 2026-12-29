import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-5 text-center items-stretch justify-center mt-46">
      <main className="relative">
        <h2 className="text-4xl">Next js Fetching and redering</h2>
        <h2 className="text-7xl absolute inset-0 -top-25 opacity-10 font-medium">Next js Fetching and redering & styling</h2>
      </main>
      <div>
        <button className="btn px-5 rounded-lg bg-amber-500 py-2">lets explore</button>
      </div>
    </div>
  );
}
