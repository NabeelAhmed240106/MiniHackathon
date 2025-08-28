import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../Config/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function getRoleForUid(uid) {
  try {
    const raw = localStorage.getItem("role_map");
    if (!raw) return null;
    const map = JSON.parse(raw);
    return map?.[uid] || null;
  } catch {
    return null;
  }
}

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const role = getRoleForUid(cred.user.uid);

      if (role === "Admin") navigate("/admin");
      else if (role === "Manager") navigate("/manager");
      else navigate("/user");
      toast.success("Logged in successfully!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (error) {
      console.error(error);
      setErr(error.code || "Login failed");
      toast.error("Login failed. Please check your credentials.", {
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
      <h2 className="text-2xl font-bold mb-4 text-white text-center">Login</h2>


      <form onSubmit={handleSubmit} className="space-y-3">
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
          placeholder="Enter Password"
          className="w-full p-2 rounded border border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <button className="w-full py-2 rounded bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-semibold hover:scale-105 transition-transform">
          Login
        </button>
      </form>
    </div>
  );
}
