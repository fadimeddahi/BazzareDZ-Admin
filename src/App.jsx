import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProductCreate from "./components/Productcreate";
import ProductBulkCreate from "./components/ProductBulkCreate";
import CategoryCreate from "./components/CategoryCreate";
import OrdersList from "./components/Orderslist";
import Register from "./components/Register";
import Login from "./components/Login";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const adminUser = localStorage.getItem('adminUser');
  return adminUser ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <div className="p-6 max-w-5xl mx-auto">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-center">لوحة إدارة التجارة الإلكترونية</h1>
                <button
                  onClick={() => {
                    localStorage.removeItem('adminUser');
                    window.location.href = '/';
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  تسجيل الخروج
                </button>
              </div>
              <CategoryCreate />
              <div className="my-10" />
              <ProductCreate />
              <div className="my-10" />
              <ProductBulkCreate />
              <div className="my-10" />
              <OrdersList />
            </div>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
