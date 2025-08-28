import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // assuming you use react-router
import Header from "../../Components/co/Header";

const initialProducts = [
  { id: 1, name: "Zinger Burger", price: 450 },
  { id: 2, name: "Fries", price: 150 },
];

export default function ProductList() {
  const [products, setProducts] = useState(initialProducts);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", price: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    if (editing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? { ...p, name: form.name, price: Number(form.price) }
            : p
        )
      );
      setEditing(null);
    } else {
      setProducts((prev) => [
        ...prev,
        { id: Date.now(), name: form.name, price: Number(form.price) },
      ]);
    }
    setForm({ name: "", price: "" });
  };

  const handleDelete = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));
  const handleEdit = (product) => {
    setEditing(product);
    setForm({ name: product.name, price: product.price });
  };

  return (
    <div className="min-h-screen w-full relative bg-black overflow-hidden">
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

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <div className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow-lg transition-all duration-300 hover:scale-105">
              Products
            </h1>
            <button
              onClick={() => navigate("/user")}
              className="px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-gray-700 to-gray-900 shadow-md transition-all duration-300 hover:scale-110 hover:shadow-[0_0_18px_rgba(255,255,255,0.4)]"
            >
              Back to Dashboard
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-3 mb-6 flex-wrap items-center bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-300"
          >
            <input
              type="text"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border border-white/30 bg-white/5 text-white placeholder-gray-300 p-2 rounded-lg flex-1 min-w-[150px] focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 hover:scale-105"
            />
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="border border-white/30 bg-white/5 text-white placeholder-gray-300 p-2 rounded-lg w-28 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 hover:scale-105"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-600 shadow-md transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]"
            >
              {editing ? "Update" : "Add"} Product
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm({ name: "", price: "" });
                }}
                className="px-4 py-2 rounded-lg font-semibold text-gray-800 bg-gradient-to-r from-gray-200 to-gray-300 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
              >
                Cancel
              </button>
            )}
          </form>

          <div className="grid gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              >
                <div>
                  <div className="font-semibold text-white">{p.name}</div>
                  <div className="text-sm text-gray-300">Rs. {p.price}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-3 py-1 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow transition-all duration-300 hover:scale-110 hover:shadow-[0_0_18px_rgba(59,130,246,0.6)]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 rounded-lg font-semibold text-white bg-gradient-to-r from-red-500 to-pink-600 shadow transition-all duration-300 hover:scale-110 hover:shadow-[0_0_18px_rgba(239,68,68,0.6)]"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
