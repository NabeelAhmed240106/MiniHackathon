import React, { useEffect, useState } from "react";

export default function ProductForm({
  initial = { name: "", price: "" },
  onSubmit,
}) {
  const [form, setForm] = useState(initial || { name: "", price: "" });

  useEffect(() => {
    if (initial) {
      setForm(initial);
    } else {
      setForm({ name: "", price: "" });
    }
  }, [initial?.id]);

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, price: Number(form.price) });
    setForm({ name: "", price: "" });
  };

  return (
    <form
      onSubmit={submit}
      className="flex gap-3 items-center bg-white/10 backdrop-blur-lg border border-white/20 
             rounded-2xl shadow-lg p-6 transition-all duration-300 
             hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]"
    >
      <input
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="border border-white/20 bg-black/30 text-white placeholder-gray-400 
               p-3 rounded-xl flex-1 focus:outline-none focus:ring-2 
               focus:ring-cyan-400 shadow-inner"
        placeholder="Product Name"
      />
      <input
        type="number"
        required
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        className="border border-white/20 bg-black/30 text-white placeholder-gray-400 
               p-3 rounded-xl w-40 focus:outline-none focus:ring-2 
               focus:ring-purple-400 shadow-inner"
        placeholder="Product Price"
      />
      <button
        className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 
               text-white px-6 py-3 rounded-xl font-semibold 
               transition-all duration-300 hover:scale-105 
               hover:shadow-[0_0_15px_rgba(59,130,246,0.6)]"
      >
        {initial?.id ? "Update" : "Save"}
      </button>
    </form>
  );
}
