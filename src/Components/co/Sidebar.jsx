import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { auth } from "../../Config/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

const Sidebar = ({ role = "User" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-50 bg-gradient-to-r from-cyan-500 to-pink-500 p-2 rounded-lg text-white shadow-lg"
      >
        <Menu size={24} />
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 p-4 border-r border-white/20 backdrop-blur-xl bg-white/10 shadow-lg transform transition-transform duration-300
  ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center mb-6">
          <span className="text-white font-bold">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg bg-red-500 text-white"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-3 text-white font-medium">
          <Link
            to={
              role === "Admin"
                ? "/admin"
                : role === "Manager"
                ? "/manager"
                : "/user"
            }
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>

          {role === "Admin" && (
            <>
              <Link to="/admin/branches" onClick={() => setIsOpen(false)}>
                Branches
              </Link>
              <Link to="/admin/products" onClick={() => setIsOpen(false)}>
                Products
              </Link>
              <Link to="/admin/inventory" onClick={() => setIsOpen(false)}>
                Inventory
              </Link>
              <Link to="/admin/employees" onClick={() => setIsOpen(false)}>
                Employees
              </Link>
              <button onClick={logout} className="">
                Logout
              </button>
            </>
          )}

          {role === "Manager" && (
            <>
              <Link to="/manager/inventory" onClick={() => setIsOpen(false)}>
                Branch Inventory
              </Link>
              <Link to="/manager/employees" onClick={() => setIsOpen(false)}>
                Employees
              </Link>
              <button onClick={logout} className="">
                Logout
              </button>
            </>
          )}

          {role === "User" && (
            <>
              <Link to="/products" onClick={() => setIsOpen(false)}>
                Products
              </Link>
              <Link to="/order" onClick={() => setIsOpen(false)}>
                Place Order
              </Link>
              <Link to="/review" onClick={() => setIsOpen(false)}>
                Write Review
              </Link>
              <button onClick={logout} className="">
                Logout
              </button>
            </>
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
