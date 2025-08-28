import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import UserDashboard from "../../Components/Dashboards/UserDashboard.jsx";

export default function UserHome() {
  return (
    <div className="min-h-screen w-full relative bg-black overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, rgba(255, 20, 147, 0.2), transparent 40%),
            radial-gradient(circle at 90% 30%, rgba(0, 255, 255, 0.15), transparent 50%),
            radial-gradient(circle at 50% 80%, rgba(138, 43, 226, 0.18), transparent 55%),
            #000000
          `,
        }}
      />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <div className="flex flex-1">
          <Sidebar role="User" />
          <main className="flex-1 min-h-screen p-6 bg-white/5 backdrop-blur-xl border-l border-white/10 shadow-inner rounded-tl-2xl">
            <UserDashboard />
          </main>
        </div>
      </div>
    </div>
  );
}
