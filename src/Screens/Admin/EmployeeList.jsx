import React, { useEffect, useState } from "react";
import Header from "../../Components/co/Header.jsx";
import Sidebar from "../../Components/co/Sidebar.jsx";
import EmployeeForm from "../../Components/AllForms/EmployeeForm.jsx";
import { db } from "../../Config/FirebaseConfig.jsx";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const [branches, setBranches] = useState([]);
  const [editing, setEditing] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);

  const navigate = useNavigate();

  const branchesRef = collection(db, "branches");

  useEffect(() => {
    const fetchBranches = async () => {
      const data = await getDocs(branchesRef);
      const formatted = data.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        employees: doc.data().employees || [],
      }));
      setBranches(formatted);
    };
    fetchBranches();
  }, []);

  const handleEmployeeSubmit = async (employee) => {
    if (!selectedBranch) return;
    const branchDoc = doc(db, "branches", selectedBranch.id);
    let updatedEmployees;

    if (editing) {
      updatedEmployees = selectedBranch.employees.map((e) =>
        e.id === employee.id ? employee : e
      );
    } else {
      updatedEmployees = [...selectedBranch.employees, employee];
    }

    await updateDoc(branchDoc, { employees: updatedEmployees });

    setBranches((prev) =>
      prev.map((b) =>
        b.id === selectedBranch.id ? { ...b, employees: updatedEmployees } : b
      )
    );

    setEditing(null);
    setSelectedBranch(null);
  };

  const handleDelete = async (branchId, employeeId) => {
    const branch = branches.find((b) => b.id === branchId);
    if (!branch) return;

    const updatedEmployees = branch.employees.filter(
      (e) => e.id !== employeeId
    );
    await updateDoc(doc(db, "branches", branchId), {
      employees: updatedEmployees,
    });

    setBranches((prev) =>
      prev.map((b) =>
        b.id === branchId ? { ...b, employees: updatedEmployees } : b
      )
    );
  };

  return (
    <div className="min-h-screen w-full relative bg-black">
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

      <div className="relative z-10">
        <Header />
        <div className="flex">
          <Sidebar role="Admin" />
          <main className="flex-1 p-6 min-h-screen text-white">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold">All Branch Employees</h1>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition"
              >
                ← Back
              </button>
            </div>

            {branches.map((b) => (
              <div
                key={b.id}
                className="border border-gray-700 p-5 rounded-xl mb-6 shadow-lg bg-gray-900/50 backdrop-blur-md 
                       transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                <div className="font-semibold text-xl mb-3">{b.name}</div>

                {!editing && !selectedBranch && (
                  <button
                    onClick={() => setSelectedBranch(b)}
                    className="mb-4 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg transition"
                  >
                    + Add Employee
                  </button>
                )}

                {selectedBranch?.id === b.id && (
                  <EmployeeForm
                    initial={editing || undefined}
                    onSubmit={handleEmployeeSubmit}
                    onCancel={() => {
                      setEditing(null);
                      setSelectedBranch(null);
                    }}
                  />
                )}

                {b.employees.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {b.employees.map((e) => (
                      <li
                        key={e.id}
                        className="flex justify-between items-center bg-gray-800/60 p-3 rounded-lg 
                               transition duration-300 hover:bg-gray-700/60 hover:scale-[1.01]"
                      >
                        <span>
                          <span className="font-semibold text-pink-400">
                            {e.name}
                          </span>{" "}
                          - <span className="text-cyan-300">{e.contact}</span> -{" "}
                          <span className="text-yellow-300">{e.email}</span>
                        </span>
                        <span className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditing(e);
                              setSelectedBranch(b);
                            }}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded text-sm transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(b.id, e.id)}
                            className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-sm transition"
                          >
                            Delete
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-gray-400 italic">
                    No employees available at the moment.
                  </p>
                )}
              </div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
