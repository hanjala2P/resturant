"use client";
import { CartContext } from "@/context/CartProvider";
import React, { use, useState } from "react";

const CartBtn = ({ food }) => {
  const [inCart, setInCart] = useState(false);
  const { addToCart } = use(CartContext);
  const handleAddToCart = () => {
    addToCart(food);
    setInCart(true);
  };

  return (
    <button
      disabled={inCart}
      onClick={handleAddToCart}
      className="flex-1 py-2 px-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-colors cursor-pointer disabled:bg-gray-100 disabled:text-gray-400"
    >
      {inCart ? "added" : "Add to Cart"}
    </button>
  );
};

export default CartBtn;
