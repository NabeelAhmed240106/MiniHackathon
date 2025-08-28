import { Link } from "react-router-dom";

export default function ManagerDashboard() {
  return (
    <div className="min-h-screen relative bg-black">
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

  <div className="relative z-10 p-8">
    <h1
      className="text-3xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                 text-transparent bg-clip-text drop-shadow-lg"
    >
      Manager Dashboard
    </h1>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Link
        to="/manager/inventory"
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white 
                   shadow-md transition-all duration-300 
                   hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] hover:scale-105"
      >
        <h2 className="text-xl font-semibold mb-2">Branch Inventory</h2>
        <p className="text-sm text-gray-300">Manage and monitor stock levels</p>
      </Link>

      <Link
        to="/manager/employees"
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-white 
                   shadow-md transition-all duration-300 
                   hover:shadow-[0_0_25px_rgba(255,20,147,0.4)] hover:scale-105"
      >
        <h2 className="text-xl font-semibold mb-2">Employees</h2>
        <p className="text-sm text-gray-300">View, add and manage staff</p>
      </Link>
    </div>
  </div>
</div>

  );
}
