import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../Config/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function saveRole(uid, role) {
  try {
    const raw = localStorage.getItem("role_map");
    const map = raw ? JSON.parse(raw) : {};
    map[uid] = role;
    localStorage.setItem("role_map", JSON.stringify(map));
  } catch (err) {
    console.error("saveRole failed", err);
  }
}

export default function SignupForm() {
  const [name,setName]=useState("");  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [info, setInfo] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setInfo("");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password,name);
      saveRole(cred.user.uid, role);
      setInfo("Account created. Redirecting to login...");
      setTimeout(() => navigate("/login"), 800);
      toast.success("Account created successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (err) {
      console.error(err);
      setInfo(err.message || "Signup failed");
      toast.error("Signup failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,20,147,0.3),0_0_30px_rgba(0,255,255,0.2),0_0_40px_rgba(138,43,226,0.2)]">
      <h2 className="text-2xl font-bold mb-4 text-white text-center">
        Sign Up
      </h2>


      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Your Name"
          className="w-full p-2 rounded border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Your Email"
          className="w-full p-2 rounded border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />

        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Your Password"
          className="w-full p-2 rounded border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 rounded border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
        >
          <option value="User" className="bg-black text-white ">User</option>
          <option value="Manager" className="bg-black text-white ">Branch Manager</option>
          <option value="Admin" className="bg-black text-white ">Admin</option>
        </select>

        <button className="w-full py-2 rounded bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold hover:scale-105 transition-transform">
          Sign Up
        </button>
      </form>
    </div>
  );
}
