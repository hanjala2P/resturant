import FoodCard from '@/Components/cards/FoodCard';
import { Ruthie } from 'next/font/google';
import React from 'react';
import { resolve } from 'styled-jsx/css';
import CartItems from './CartItems';
import InputSearch from '@/Components/search/InputSearch';

const getFoods =async(search)=>{
        const res = await fetch( `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`,{next:{revalidate :10}})
        const data =await res.json();
        await new Promise((resolve)=>setTimeout(resolve,1000));
        return data.foods || [];
    }

const Foods = async ({searchParams}) => {
    const {search = ""}=await searchParams;

    const foods = await getFoods(search)
    return (
        <div>
           <h2 className='font-medium text-2xl'>
            Total <span className='text-amber-500'>{foods.length} </span>foods found
           </h2>
           <section>
            <InputSearch></InputSearch>
           </section>
           <div className="flex gap-5">
                  <div className='flex-1 grid grid-cols-3 my-5 gap-5'>
        {
            foods.map(food=> <FoodCard key={food.id} food={food}></FoodCard>)
        }
           </div>
           <div className="rounded-xl border-2 w-[250px] p-4">
            <h2 className='text-2xl font-bold'>Cart items</h2> <hr />
            <CartItems ></CartItems>
           </div>
           </div>
         
        </div>
    );
};

export default Foods;