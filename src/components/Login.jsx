import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "../api/axios";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axiosInstance.post("/users/login", {
        email: formData.email,
        password: formData.password
      });
      
      console.log("Login response:", response.data);
      
      // Store complete user data including token
      const userData = {
        ...response.data,
        token: response.data.token || response.data.access_token // Handle different token field names
      };
      
      localStorage.setItem('adminUser', JSON.stringify(userData));
      
      // Redirect to dashboard
      navigate("/dashboard");
      
    } catch (err) {
      setError(err.response?.data?.message || "فشل في تسجيل الدخول.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900">تسجيل الدخول</h2>
          <p className="text-center text-gray-600 mt-2">دخول إلى لوحة التحكم الإدارية</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              name="email"
              type="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
            <input
              name="password"
              type="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="كلمة المرور"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
          <div className="text-center space-y-2">
            <Link to="/" className="text-blue-600 hover:text-blue-500 block">
              إنشاء حساب جديد
            </Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-500 block">
              العودة إلى لوحة التحكم
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
