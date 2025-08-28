import React, { useState, useEffect } from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import BranchForm from "../../Components/AllForms/BranchForm.jsx";
import { db } from "../../Config/FirebaseConfig.jsx";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function BranchManagerHome() {
  const [branches, setBranches] = useState([]);
  const branchesRef = collection(db, "branches");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBranches = async () => {
      const data = await getDocs(branchesRef);
      setBranches(data.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    fetchBranches();
  }, []);

  const addBranch = async (payload) => {
    const docRef = await addDoc(branchesRef, {
      ...payload,
      employees: [],
      inventory: {},
    });
    setBranches((prev) => [
      ...prev,
      { id: docRef.id, ...payload, employees: [], inventory: {} },
    ]);
  };

  const removeBranch = async (id) => {
    const docRef = doc(db, "branches", id);
    await deleteDoc(docRef);
    setBranches((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar role="Admin" />
        <main
          className="flex-1 p-6 
                     min-h-screen text-white"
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
          <div className="flex items-center justify-between mb-6">
            <h1
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 
                       bg-clip-text text-transparent drop-shadow-lg"
            >
              Branch Management
            </h1>
            <button
              onClick={() => navigate(-1)}
              className="bg-gradient-to-r from-gray-700 to-gray-900 px-5 py-2 rounded-xl 
                     text-white font-medium transition-all duration-300 
                     hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            >
              Back
            </button>
          </div>

          <div className="mb-6">
            <BranchForm onSubmit={addBranch} />
          </div>

          <div className="space-y-4">
            {branches.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between p-5 rounded-2xl 
                       bg-white/10 backdrop-blur-md border border-white/20 
                       transition-all duration-300 hover:scale-[1.02] 
                       hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
              >
                <div>
                  <div className="font-semibold text-lg text-white">
                    {b.name}
                  </div>
                  <div className="text-sm text-gray-300">{b.location}</div>
                </div>
                <button
                  onClick={() => removeBranch(b.id)}
                  className="bg-gradient-to-r from-pink-500 to-red-600 px-4 py-2 rounded-xl 
                         text-white font-semibold transition-all duration-300 
                         hover:scale-105 hover:shadow-[0_0_15px_rgba(255,0,0,0.6)]"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
