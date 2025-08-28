import React, { useState } from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import { useNavigate } from "react-router-dom";

const initialBranch = {
  id: 1,
  name: "Gulshan Branch",
  inventory: { chicken: 50, mutton: 80 },
};

export default function BranchInventory() {
  const [branch, setBranch] = useState(initialBranch);
  const navigate = useNavigate();

  function addStock(item, qty) {
    setBranch((b) => ({
      ...b,
      inventory: { ...b.inventory, [item]: (b.inventory[item] || 0) + qty },
    }));
  }

  return (


    <div className="min-h-screen relative bg-black">
  <div className="relative z-20">
    <Header />
  <Sidebar role="Manager" />
  </div>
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
    <main className="flex-1 p-8 min-h-screen">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6 text-white 
                      transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]">
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                         text-transparent bg-clip-text drop-shadow-lg">
            {branch.name} Inventory
          </h1>
          <button
            onClick={() => navigate("/manager")}
            className="bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black 
                       text-white px-5 py-2 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            Back
          </button>
        </div>

        <pre className="bg-black/40 p-4 rounded-xl border border-white/20 overflow-x-auto text-sm mb-6">
          {JSON.stringify(branch.inventory, null, 2)}
        </pre>

        <h2 className="text-xl font-semibold mb-4">Quick Stock Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <button
            onClick={() => addStock("fries", 10)}
            className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 
                       text-white px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,0,255,0.4)]"
          >
            🍟 Add Fries
          </button>

          <button
            onClick={() => addStock("burger", 5)}
            className="bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 
                       text-white px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,255,0,0.4)]"
          >
            🍔 Add Burgers
          </button>

          <button
            onClick={() => addStock("pizza", 3)}
            className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 
                       text-white px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]"
          >
            🍕 Add Pizza
          </button>

          <button
            onClick={() => addStock("drinks", 12)}
            className="bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-700 hover:to-cyan-900 
                       text-white px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,255,255,0.4)]"
          >
            🥤 Add Drinks
          </button>

          <button
            onClick={() => addStock("nuggets", 15)}
            className="bg-gradient-to-r from-yellow-500 to-yellow-700 hover:from-yellow-600 hover:to-yellow-800 
                       text-black font-semibold px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,0,0.4)]"
          >
            🍗 Add Nuggets
          </button>

          <button
            onClick={() => addStock("icecream", 8)}
            className="bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 
                       text-white px-4 py-3 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,0,255,0.4)]"
          >
            🍦 Add Ice Cream
          </button>
        </div>
      </div>
    </main>
  </div>
</div>

  );
}
