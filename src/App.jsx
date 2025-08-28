import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoginPage from "./Screens/auth/LoginPage.jsx";
import SignupPage from "./Screens/auth/SignupPage.jsx";
import AdminHome from "./Screens/Admin/AdminHome.jsx";
import ProductManagement from "./Screens/Admin/ProductManagement.jsx";
import InventoryManagement from "./Screens/Admin/InventoryManagement.jsx";
import BranchManagerHome from "./Screens/Admin/BranchManagerHome.jsx";
import EmployeeList from "./Screens/Admin/EmployeeList.jsx";
import ManagerHome from "./Screens/Manager/ManagerHome.jsx";
import BranchInventory from "./Screens/Manager/BranchInventory.jsx";
import EmployeeManag from "./Screens/Manager/EmployeeManag.jsx";
import UserHome from "./Screens/Users/UserHome.jsx";
import ProductList from "./Screens/Users/ProductList.jsx";
import OrderPage from "./Screens/Users/OrderPage.jsx";
import Review from "./Screens/Users/Review.jsx";
import DataNotFound from "./DataNotFound.jsx";
import ProtectedRoute from "./Components/co/ProtectedRoute.jsx";
import AdminDashboard from "./Components/Dashboards/AdminDashboard.jsx";

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="Admin">
                <AdminHome />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRole="Admin"><AdminDashboard /></ProtectedRoute>} />
          <Route
            path="/admin/branches"
            element={
              <ProtectedRoute allowedRole="Admin">
                <BranchManagerHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute allowedRole="Admin">
                <ProductManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <ProtectedRoute allowedRole="Admin">
                <InventoryManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/employees"
            element={
              <ProtectedRoute allowedRole="Admin">
                <EmployeeList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manager"
            element={
              <ProtectedRoute allowedRole="Manager">
                <ManagerHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/inventory"
            element={
              <ProtectedRoute allowedRole="Manager">
                <BranchInventory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/employees"
            element={
              <ProtectedRoute allowedRole="Manager">
                <EmployeeManag />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user"
            element={
              <ProtectedRoute allowedRole="User">
                <UserHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/products"
            element={
              <ProtectedRoute allowedRole={["User", "Manager", "Admin"]}>
                <ProductList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order"
            element={
              <ProtectedRoute allowedRole="User">
                <OrderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/review"
            element={
              <ProtectedRoute allowedRole="User">
                <Review />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<DataNotFound />} />
        </Routes>
      </Router>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}
