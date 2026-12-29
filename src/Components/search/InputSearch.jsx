"use client"
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';


const InputSearch = () => {
    const router =useRouter();
    const params=useSearchParams();
    const handleSubmit=(e)=>{
        e.preventDefault();
        const form = e.target;
        const value = form.search.value;
        const newParams = new URLSearchParams(params.toString());
        newParams.set("search" ,value)
        router.push(`?${newParams.toString()}`)
        
    }
  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2"
      >
   
        <input
          type="search"
          name="search"
          id="food-search"
          placeholder="Search food here"
          className="h-10 w-60 rounded-sm bg-neutral-900 px-3 text-sm text-white placeholder-neutral-400 outline outline-1 outline-stone-700 transition focus:outline-orange-500"
        />
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-sm bg-orange-500 px-4 text-sm font-medium text-white transition hover:bg-orange-600 active:scale-95"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default InputSearch;