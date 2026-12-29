import { FoodCardSkeleton } from '@/Components/Skelition/FoodCardSkelition';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-3 my-5 gap-5 mt-4'>
           {
            [...Array(12)].map((_,index)=><FoodCardSkeleton key={index}></FoodCardSkeleton>)
           }
        </div>
    );
};

export default loading;