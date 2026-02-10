"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart } from "lucide-react";
import Cart from "./Cart"; // Make sure this path is correct

/* ==================== Product Data ==================== */
const products = [
  {
    category: "Shoes",
    name: "Nike ACG Lava Loaf",
    description: "Men's All-Terrain Shoe",
    price: "R 5 000",
    colors: [
      { name: "Black", image: "nike (1).png" },
      { name: "Red", image: "nike (2).png" },
      { name: "Green", image: "nike (3).png" },
    ],
  },
  {
    category: "Clothing",
    name: "Men's Thema-Fit Jacket",
    description: "Lightweight waterproof jacket",
    price: "R 3 200",
    colors: [
      { name: "Blue", image: "https://static.nike.com/a/images/t_prod_ss/w_640,c_limit,f_auto/54321-jacket.png" },
      { name: "Green", image: "https://static.nike.com/a/images/t_prod_ss/w_640,c_limit,f_auto/54322-jacket.png" },
    ],
  },
  {
    category: "Equipment",
    name: "Nike Gym Bag",
    description: "Durable and spacious",
    price: "R 1 200",
    colors: [
      { name: "Black", image: "https://static.nike.com/a/images/t_prod_ss/w_640,c_limit,f_auto/67890-bag.png" },
    ],
  },
];

/* ==================== Product Card Component ==================== */
const ProductCard = ({ product, addToCart }) => {
  const [currentImage, setCurrentImage] = useState(product.colors[0].image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);

  return (
    <div className="w-full bg-transparent hover:shadow-xl transition-shadow duration-300 mx-auto cursor-pointer p-4 border rounded">
      {/* Main Product Image */}
      <div className="w-full aspect-square bg-gray-50">
        <img
          src={currentImage}
          alt={product.name}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Color Selector */}
      <div className="flex items-center gap-1 mt-4 mb-2">
        {product.colors.map((color, index) => (
          <div
            key={index}
            title={color.name}
            className={`w-5 h-5 rounded-full border cursor-pointer ${
              selectedColor === color.name ? "border-black" : "border-gray-300"
            }`}
            style={{ backgroundColor: color.name.toLowerCase() }}
            onMouseEnter={() => setCurrentImage(color.image)}
            onClick={() => setSelectedColor(color.name)}
          ></div>
        ))}
      </div>

      {/* Product Info */}
      <div>
        <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Just In</p>
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-sm text-gray-700 my-2">{product.description}</p>
        <p className="text-sm text-gray-500">{product.colors.length}-colors available</p>
        <p className="text-lg font-semibold mt-2">{product.price}</p>
      </div>

      {/* Add to Cart Button */}
      <button
        className="mt-3 w-full bg-black text-white py-1 rounded hover:bg-gray-800 transition"
        onClick={() => addToCart(product, selectedColor)}
      >
        Add to Cart
      </button>
    </div>
  );
};

/* ==================== Product List Component ==================== */
const ProductList = ({ category, addToCart }) => {
  const filteredProducts = products.filter((p) => p.category === category);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-2 lg:gap-2">
      {filteredProducts.map((product, index) => (
        <ProductCard key={index} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
};

/* ==================== Main Card Component ==================== */
export default function Card() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart
  const addToCart = (product, color) => {
    const item = {
      ...product,
      selectedColor: color,
      id: `${product.name}-${color}-${Date.now()}`,
    };
    setCart((prev) => [...prev, item]);
    setIsCartOpen(true);
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Handle checkout
  const handleCheckout = () => {
    alert("Checkout successful!");
    setCart([]);
    localStorage.removeItem("cart");
    setIsCartOpen(false);
  };

  return (
    <div className="relative p-6">
      {/* Cart Icon */}
      <button
        className="fixed top-6 right-6 z-50 bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition"
        onClick={() => setIsCartOpen(!isCartOpen)}
        aria-label="Toggle Cart"
      >
        <ShoppingCart size={24} />
        {cart.length > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
            {cart.length}
          </span>
        )}
      </button>

      {/* Product Sections */}
      <h1 className="text-2xl font-bold mb-4">Nike Products</h1>

      <h2 className="text-xl font-semibold mb-2">Shoes</h2>
      <ProductList category="Shoes" addToCart={addToCart} />

      <h2 className="text-xl font-semibold mt-8 mb-2">Clothing</h2>
      <ProductList category="Clothing" addToCart={addToCart} />

      <h2 className="text-xl font-semibold mt-8 mb-2">Equipment</h2>
      <ProductList category="Equipment" addToCart={addToCart} />

      {/* Sliding Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl p-6 z-40 transform transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          className="mb-4 text-gray-500 hover:text-gray-800"
          onClick={() => setIsCartOpen(false)}
        >
          Close
        </button>
        <Cart
          cartItems={cart}
          removeFromCart={removeFromCart}
          handleCheckout={handleCheckout}
        />
      </div>

      {/* Overlay when cart is open */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30"
          onClick={() => setIsCartOpen(false)}
        ></div>
      )}
    </div>
  );
}
