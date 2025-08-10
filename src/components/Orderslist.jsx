import React, { useEffect, useState } from "react";
import { axiosInstance } from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
      navigate('/');
      return;
    }

    setLoading(true);
    axiosInstance.get("/orders/all")
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Orders fetch error:', err);
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem('adminUser');
          navigate('/');
        } else {
          setError(err.response?.data?.message || "فشل في جلب الطلبات");
        }
        setLoading(false);
      });
  }, [navigate]);

  if (loading) return <p>جاري تحميل الطلبات...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!orders.length) return <p>لا توجد طلبات.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">جميع الطلبات</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border bg-white rounded-lg shadow">
          <thead>
            <tr className="bg-gray-50">
              <th className="border p-3 text-right font-semibold">رقم الطلب</th>
              <th className="border p-3 text-right font-semibold">العميل</th>
              <th className="border p-3 text-right font-semibold">الهاتف</th>
              <th className="border p-3 text-right font-semibold">الولاية</th>
              <th className="border p-3 text-right font-semibold">البلدية</th>
              <th className="border p-3 text-right font-semibold">عدد المنتجات</th>
              <th className="border p-3 text-right font-semibold">المجموع</th>
              <th className="border p-3 text-right font-semibold">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="border p-3">{order.number || order.id}</td>
                <td className="border p-3">{order.full_name || "غير محدد"}</td>
                <td className="border p-3">{order.phone_number || "غير محدد"}</td>
                <td className="border p-3">{order.willaya || "غير محدد"}</td>
                <td className="border p-3">{order.commune || "غير محدد"}</td>
                <td className="border p-3">{order.number_of_items || 0}</td>
                <td className="border p-3">{order.total ? `${order.total} دج` : "غير محدد"}</td>
                <td className="border p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.confirmed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.confirmed ? 'مؤكد' : 'في الانتظار'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
