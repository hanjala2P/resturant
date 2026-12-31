'use client';

import React, { use } from 'react';
import { CartContext } from '@/context/CartProvider';
import Image from 'next/image';

const CartItems = () => {
  const { cart = [], removeFromCart, clearCart } = use(CartContext);

  const totalPrice = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0
  );

  return (
    <div className="space-y-4 text-white">
      <div className="flex items-center justify-between">
        <p className="font-semibold">
          {cart.length} {cart.length === 1 ? 'Item' : 'Items'} added
        </p>

        {cart.length > 0 && clearCart && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-orange-400 hover:underline cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <p className="text-sm text-zinc-400">Your cart is empty.</p>
      ) : (
        <ul className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
          {cart.map((item) => {
            const imgSrc = item.foodImg || item.strMealThumb || '';

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-sm"
              >
                {imgSrc ? (
                  <Image
                    src={imgSrc}
                    alt={item.title}
                    className="w-12 h-12 rounded-md object-cover border border-zinc-700 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-md bg-zinc-800 flex items-center justify-center text-[10px] text-zinc-400 shrink-0">
                    No Img
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{item.title}</p>
                  <p className="text-xs text-orange-400">৳ {item.price}</p>
                </div>

                {removeFromCart && (
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="text-xs px-2 py-1 rounded bg-zinc-800 hover:bg-red-500/20 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <div className="pt-3 border-t border-zinc-800 flex items-center justify-between font-semibold">
        <span>Total</span>
        <span className="text-orange-400">৳ {totalPrice}</span>
      </div>
    </div>
  );
};

export default CartItems;