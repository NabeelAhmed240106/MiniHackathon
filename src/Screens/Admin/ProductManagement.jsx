import React, { useEffect, useState } from "react";
import { db } from "../../Config/FirebaseConfig.jsx";
import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import ProductForm from "../../Components/AllForms/ProductForm.jsx";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);

  const navigate = useNavigate();

  const productsRef = collection(db, "products");

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getDocs(productsRef);
      setProducts(data.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchProducts();
  }, []);

  const addProduct = async (p) => {
    const docRef = await addDoc(productsRef, p);
    setProducts((prev) => [...prev, { id: docRef.id, ...p }]);
  };

  const updateProduct = async (id, p) => {
    const docRef = doc(db, "products", id);
    await updateDoc(docRef, p);
    setProducts((prev) => prev.map((x) => (x.id === id ? { ...x, ...p } : x)));
  };

  const deleteProduct = async (id) => {
    const docRef = doc(db, "products", id);
    await deleteDoc(docRef);
    setProducts((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar role="Admin" />
        <main
          className="flex-1 p-6 min-h-screen"
          style={{
            background: `
        radial-gradient(ellipse 120% 80% at 70% 20%, rgba(255, 20, 147, 0.15), transparent 50%),
        radial-gradient(ellipse 100% 60% at 30% 10%, rgba(0, 255, 255, 0.12), transparent 60%),
        radial-gradient(ellipse 90% 70% at 50% 0%, rgba(138, 43, 226, 0.18), transparent 65%),
        radial-gradient(ellipse 110% 50% at 80% 30%, rgba(255, 215, 0, 0.08), transparent 40%),
        #000000
      `,
          }}
        >
          <h1 className="text-2xl font-semibold mb-4 text-white">
            Product Management
          </h1>

          <button
            onClick={() => navigate(-1)}
            className="mb-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-5 py-2 rounded-lg 
                   hover:shadow-[0_0_15px_rgba(59,130,246,0.7)] transition-all duration-300"
          >
            Back
          </button>

          <div className="mb-6">
            <ProductForm
              initial={editing || undefined}
              onSubmit={(payload) => {
                if (editing) {
                  updateProduct(editing.id, payload);
                  setEditing(null);
                } else addProduct(payload);
              }}
            />
          </div>

          <div>
            {products.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between border p-4 rounded-2xl mb-3 shadow bg-white/10 backdrop-blur-md"
              >
                <div>
                  <div className="font-medium text-lg text-white">{p.name}</div>
                  <div className="text-sm text-gray-300">Rs. {p.price}</div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setEditing(p)}
                    className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg font-medium
                           hover:shadow-[0_0_15px_rgba(251,191,36,0.7)] transition-all duration-300"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-medium
                           hover:shadow-[0_0_15px_rgba(239,68,68,0.7)] transition-all duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
