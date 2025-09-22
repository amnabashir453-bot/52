"use client";
import React, { useState } from "react";

export default function HomePage() {
  const [productImage, setProductImage] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProductImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePublish = () => {
    console.log({
      title,
      price,
      description,
      image: productImage || "/product.jpg",
    });
    alert("✅ Product published successfully!");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-6">
      <div className="backdrop-blur-xl bg-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-3xl border border-white/30">
        <h1 className="text-4xl font-extrabold text-center text-white drop-shadow-md mb-8">
          Second-hand Product Marketplace
        </h1>

        {/* Upload Image Section */}
        <div className="border-2 border-dashed border-white/50 rounded-xl p-6 text-center bg-white/10 hover:bg-white/20 transition">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="upload"
          />
          <label
            htmlFor="upload"
            className="cursor-pointer text-lg text-yellow-300 font-semibold"
          >
            Upload Product Image
          </label>

          <div className="mt-5">
            <img
              src={productImage || "/product.jpg"}
              alt="Product"
              className="max-h-64 rounded-xl mx-auto shadow-lg border border-white/40"
            />
          </div>
        </div>

        {/* Product Details Form */}
        <div className="mt-8 space-y-5">
          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-2 border-white/40 bg-white/20 text-white placeholder-white/70 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-300 outline-none"
          />
          <input
            type="text"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border-2 border-white/40 bg-white/20 text-white placeholder-white/70 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-300 outline-none"
          />
          <textarea
            placeholder="Product Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border-2 border-white/40 bg-white/20 text-white placeholder-white/70 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-300 outline-none"
            rows={4}
          />
          <button
            onClick={handlePublish}
            className="w-full bg-yellow-400 text-gray-900 font-bold py-3 rounded-xl shadow-lg hover:bg-yellow-300 hover:scale-105 transition transform"
          >
            🚀 Publish Product
          </button>
        </div>
      </div>
    </main>
  );
}
