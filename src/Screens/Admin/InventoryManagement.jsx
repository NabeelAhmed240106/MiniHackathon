import React, { useState } from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import { useNavigate } from "react-router-dom";

const products = [
  "chicken_karahi",
  "seekh_kabab",
  "beef_burger",
  "cheese_pizza",
  "pakora",
  "soft_drinks",
  "club_sandwich",
  "spicy_wings",
  "chicken_shawarma",
  "russian_salad",
  "biryani",
  "roll_paratha",
  "zinger_burger",
  "pizza",
  "samosa",
  "cold_drinks",
  "chicken_wings",
  "shawarma",
  "fresh_salad",
  "biryani",
  "roll_paratha",
  "zinger_burger",
  "pizza",
  "samosa",
  "cold_drinks",
  "club_sandwich",
  "chicken_wings",
  "shawarma",
  "fresh_salad",
];

const initialBranches = [
  {
   id: 1,
name: "Lahore Branch",
inventory: {
  chicken_karahi: 45,
  seekh_kabab: 35,
  beef_burger: 28,
  cheese_pizza: 22,
  pakora: 50,
  soft_drinks: 95,
  club_sandwich: 30,
  spicy_wings: 32,
  chicken_shawarma: 18,
  russian_salad: 14,
}

    },
  {
   id: 2,
name: "Karachi Branch",
inventory: {
  biryani: 50,
  roll_paratha: 35,
  zinger_burger: 25,
  pizza: 18,
  samosa: 40,
  cold_drinks: 75,
  club_sandwich: 22,
  chicken_wings: 28,
  shawarma: 15,
  fresh_salad: 12,
}

    },
];

export default function InventoryManagement() {
  const [branches, setBranches] = useState(initialBranches);
  const navigate = useNavigate();

  function updateStock(branchId, item, qty) {
    setBranches((prev) =>
      prev.map((b) => {
        if (b.id !== branchId) return b;
        const currentQty = b.inventory[item] || 0;
        const newQty = currentQty + qty;
        return {
          ...b,
          inventory: { ...b.inventory, [item]: newQty >= 0 ? newQty : 0 },
        };
      })
    );
  }

  return (
    <div className="min-h-screen w-full relative bg-black">
      <Header />
      <Sidebar />
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
        radial-gradient(ellipse 120% 80% at 70% 20%, rgba(255, 20, 147, 0.15), transparent 50%),
        radial-gradient(ellipse 100% 60% at 30% 10%, rgba(0, 255, 255, 0.12), transparent 60%),
        radial-gradient(ellipse 90% 70% at 50% 0%, rgba(138, 43, 226, 0.18), transparent 65%),
        radial-gradient(ellipse 110% 50% at 80% 30%, rgba(255, 215, 0, 0.08), transparent 40%),
        #000000
      `,
        }}
      />
      <div className="relative z-10 flex">
        <Sidebar role="Admin" />
        <main className="flex-1 p-6 min-h-screen text-white">
          <div className="flex items-center justify-between mb-6">
            <h1
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-pink-500 
                       bg-clip-text text-transparent drop-shadow-lg"
            >
              Inventory Management
            </h1>
            <button
              onClick={() => navigate(-1)}
              className="bg-gradient-to-r from-gray-800 to-gray-900 px-5 py-2 rounded-xl 
                     text-white font-medium transition-all duration-300 
                     hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            >
              Back
            </button>
          </div>
          <div className="space-y-6">
            {branches.map((b) => (
              <div
                key={b.id}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 
                       transition-all duration-300 hover:scale-[1.02] 
                       hover:shadow-[0_0_25px_rgba(0,255,255,0.25)]"
              >
                <div className="font-bold text-xl text-cyan-300 drop-shadow">
                  {b.name}
                </div>
                <div className="mt-3 text-gray-200">
                  <span className="font-semibold text-pink-400">
                    Inventory:
                  </span>
                  <ul className="ml-6 list-disc mt-2 space-y-1">
                    {Object.entries(b.inventory).map(([item, qty]) => (
                      <li key={item} className="text-sm">
                        {item}:{" "}
                        <span className="font-semibold text-yellow-300">
                          {qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 flex gap-4 flex-wrap">
                  {products.map((product) => (
                    <div key={product} className="flex gap-2">
                      <button
                        onClick={() => updateStock(b.id, product, 5)}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 
                               rounded-xl text-white text-sm font-medium 
                               hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,0,0.4)] 
                               transition-all duration-300"
                      >
                        +5 {product.charAt(0).toUpperCase() + product.slice(1)}
                      </button>
                      <button
                        onClick={() => updateStock(b.id, product, -5)}
                        className="bg-gradient-to-r from-red-500 to-pink-600 px-4 py-2 
                               rounded-xl text-white text-sm font-medium 
                               hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,0,0.5)] 
                               transition-all duration-300"
                      >
                        -5 {product.charAt(0).toUpperCase() + product.slice(1)}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
