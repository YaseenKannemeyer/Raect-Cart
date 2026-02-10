"use client";

import React from "react";
import { Trash2, Heart } from "lucide-react";

export default function Cart({ cartItems, removeFromCart, handleCheckout }) {
  const itemCount = cartItems.length;

  const totalPrice = cartItems.reduce((acc, item) => {
    const priceNum = Number(item.price.replace(/[^\d]/g, ""));
    return acc + priceNum;
  }, 0);

  /* ================= EMPTY ================= */
  if (itemCount === 0) {
    return (
      <div className="px-4 py-6">
        <h1 className="text-2xl font-semibold text-center">Bag</h1>
        <p className="text-center text-gray-500 mt-1">
          0 items | —
        </p>
      </div>
    );
  }

  /* ================= WITH ITEMS ================= */
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 pt-6 pb-4 text-center">
        <h1 className="text-2xl font-semibold">Bag</h1>
        <p className="text-gray-500 mt-1">
          {itemCount} items | R {totalPrice.toLocaleString("en-ZA")}
        </p>
      </div>

      <hr className="border-gray-200 mb-2" />

      {/* Items */}
      <div className="flex-1 px-4">
        {cartItems.map((item) => (
          <div key={item.id} className="py-6 border-b border-gray-200">
            <div className="flex gap-4">
              {/* Image */}
              <img
                src={
                  item.colors.find((c) => c.name === item.selectedColor)
                    ?.image || item.colors[0].image
                }
                alt={item.name}
                className="w-28 h-20 object-contain"
              />

              {/* Info */}
              <div className="flex-1">
                <p className="font-semibold mb-1">{item.price}</p>
                <p className="font-semibold leading-snug">{item.name}</p>
                <p className="text-gray-500 text-sm">
                  {item.description}
                </p>

                <button className="mt-1 text-sm underline text-gray-700">
                  Size {item.size || "—"}
                </button>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3 border rounded-full px-4 py-2">
                <Trash2
                  size={18}
                  className="cursor-pointer"
                  onClick={() => removeFromCart(item.id)}
                />
                <span className="font-medium">1</span>
                <span className="text-xl leading-none cursor-pointer">+</span>
              </div>

              <div className="border rounded-full p-3">
                <Heart size={18} />
              </div>
            </div>

            {/* Stock warning
            <div className="flex items-center gap-2 text-[#b26a00] text-sm mt-4">
              <span className="w-4 h-4 border-2 border-[#b26a00] rounded-full flex items-center justify-center text-xs">
                !
              </span>
              Just a few left. Order soon.
            </div> */}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="px-4 py-6">
        <h2 className="text-xl font-semibold mb-4">Summary</h2>

        <div className="flex justify-between mb-3">
          <span className="flex items-center gap-2">
            Subtotal
            <span className="w-4 h-4 bg-black text-white rounded-full text-xs flex items-center justify-center">
              ?
            </span>
          </span>
          <span>R {totalPrice.toLocaleString("en-ZA")}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Estimated Delivery &amp; Handling</span>
          <span>Free</span>
        </div>

        <div className="flex justify-between font-semibold mt-4">
          <span>Total</span>
          <span>R {totalPrice.toLocaleString("en-ZA")}</span>
        </div>
      </div>

      {/* Favourites */}
      <div className="px-4 pb-24">
        <h2 className="text-xl font-semibold mb-2">Favourites</h2>
        <p>
          Want to view your favourites?{" "}
          <span className="underline font-medium">Join us</span> or{" "}
          <span className="underline font-medium">Sign in</span>
        </p>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4">
        <button
          onClick={handleCheckout}
          className="w-full bg-black text-white py-4 rounded-full text-lg font-medium"
        >
          Go to Checkout
        </button>
      </div>
    </div>
  );
}
