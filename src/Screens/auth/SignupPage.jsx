import React from "react";
import SignupForm from "../../Components/auth/Signup";
import { Link } from "react-router-dom";

export default function SignupPage() {
  return (
    <div className="min-h-screen w-full relative bg-black flex items-center justify-center p-4">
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
      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,20,147,0.3),0_0_40px_rgba(0,255,255,0.2),0_0_50px_rgba(138,43,226,0.2)]">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Create Account
        </h1>

        <SignupForm />

        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 font-semibold hover:text-cyan-500 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
