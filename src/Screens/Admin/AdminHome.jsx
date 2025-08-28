import React from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import AdminDashboard from "../../Components/Dashboards/AdminDashboard.jsx";

export default function AdminHome() {
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar role="Admin" />
        <main className="flex-1 bg-gray-50 min-h-screen">
          <AdminDashboard />
        </main>
      </div>
    </div>
  );
}
