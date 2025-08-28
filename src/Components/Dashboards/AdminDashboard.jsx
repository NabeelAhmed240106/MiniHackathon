import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div
      className="p-6 min-h-screen"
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
      <h1 className="text-3xl font-bold mb-6 flex items-center justify-between text-white">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/products"
          className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 
                 shadow-md transition transform hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          <span className="block text-lg font-semibold text-cyan-300 mb-2">
            📦 Manage Products
          </span>
          <p className="text-sm text-gray-200">
            Add, update, or remove products.
          </p>
        </Link>

        <Link
          to="/admin/branches"
          className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 
                 shadow-md transition transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,20,147,0.6)]"
        >
          <span className="block text-lg font-semibold text-pink-400 mb-2">
            🏬 Manage Branches
          </span>
          <p className="text-sm text-gray-200">View and manage all branches.</p>
        </Link>

        <Link
          to="/admin/inventory"
          className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 
                 shadow-md transition transform hover:scale-105 hover:shadow-[0_0_20px_rgba(138,43,226,0.6)]"
        >
          <span className="block text-lg font-semibold text-purple-400 mb-2">
            📊 Manage Inventory
          </span>
          <p className="text-sm text-gray-200">Track stock and availability.</p>
        </Link>

        <Link
          to="/admin/employees"
          className="backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20 
                 shadow-md transition transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,215,0,0.6)]"
        >
          <span className="block text-lg font-semibold text-yellow-300 mb-2">
            👨‍💼 Manage Employees
          </span>
          <p className="text-sm text-gray-200">
            Assign, edit, and remove employees.
          </p>
        </Link>
      </div>
    </div>
  );
}
