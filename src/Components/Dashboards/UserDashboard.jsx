import { Link } from "react-router-dom";

export default function UserDashboard() {
  return (
    <div className="p-6 min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0" />

      <div className="relative z-10">
        <h1 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow-lg transition-all duration-300 hover:scale-105">
          Customer Home
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/products"
            className="bg-white/10 backdrop-blur-lg border border-white/20 text-white p-6 rounded-2xl shadow-lg 
                   font-semibold text-lg text-center 
                   transition-all duration-300 
                   hover:scale-110 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600"
          >
            Browse Products
          </Link>

          <Link
            to="/order"
            className="bg-white/10 backdrop-blur-lg border border-white/20 text-white p-6 rounded-2xl shadow-lg 
                   font-semibold text-lg text-center 
                   transition-all duration-300 
                   hover:scale-110 hover:shadow-[0_0_25px_rgba(255,20,147,0.4)] hover:bg-gradient-to-r hover:from-pink-500 hover:to-red-500"
          >
            Place Order
          </Link>
        </div>
      </div>
    </div>
  );
}
