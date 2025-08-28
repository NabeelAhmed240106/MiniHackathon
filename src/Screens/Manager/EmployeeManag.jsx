import React, { useState } from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import EmployeeForm from "../../Components/AllForms/EmployeeForm.jsx";
import { useNavigate } from "react-router-dom";

const initialBranch = {
  id: 1,
  name: "Lahore Branch",
  employees: [{ id: 1, name: "xyz", contact: "03xxxx90", email: "xyz@.com" }],
};

export default function EmployeeManag() {
  const [branch, setBranch] = useState(initialBranch);
  const navigate = useNavigate();

  function addEmployee(emp) {
    setBranch((b) => ({
      ...b,
      employees: [...(b.employees || []), { id: Date.now(), ...emp }],
    }));
  }

  function removeEmp(id) {
    setBranch((b) => ({
      ...b,
      employees: b.employees.filter((e) => e.id !== id),
    }));
  }

  return (
    <div className="min-h-screen relative bg-black">
      <div className="relative z-20">
        <Header />
      </div>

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

      <div className="relative z-10 flex">
        <Sidebar role="Manager" />
        <main className="flex-1 p-8 min-h-screen">
          <div
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6 text-white 
                   transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)]"
          >
            <div className="flex justify-between items-center mb-6">
              <h1
                className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                       text-transparent bg-clip-text drop-shadow-lg"
              >
                Employee Management
              </h1>
              <button
                onClick={() => navigate("/manager")}
                className="bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black 
                       text-white px-5 py-2 rounded-xl shadow-md 
                       transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                Back
              </button>
            </div>

            <EmployeeForm onSubmit={addEmployee} />

            <div className="mt-6 space-y-3">
              {(branch.employees || []).map((emp) => (
                <div
                  key={emp.id}
                  className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-white/20 
                         shadow-md transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                >
                  <div>
                    <div className="font-semibold text-lg">{emp.name}</div>
                    <div className="text-sm text-gray-300">
                      {emp.contact} — {emp.email}
                    </div>
                  </div>
                  <button
                    onClick={() => removeEmp(emp.id)}
                    className="bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 
                           text-white px-4 py-2 rounded-xl shadow-md 
                           transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
