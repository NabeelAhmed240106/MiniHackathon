import React from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import ManagerDashboard from "../../Components/Dashboards/ManagerDashboard.jsx";

export default function ManagerHome() {
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar role="Manager" />
        <main className="flex-1 bg-gray-50 min-h-screen">
          <ManagerDashboard />
        </main>
      </div>
    </div>
  );
}
