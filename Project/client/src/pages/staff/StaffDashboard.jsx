import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FiDollarSign, FiShoppingCart, FiBox, FiUser } from "react-icons/fi";

export default function StaffHome() {
  const [stats, setStats] = useState({
    salesToday: 0,
    invoicesToday: 0,
    lowStock: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/staff/dashboard");
        setStats(res.data);
      } catch (err) {
        console.error("Lỗi lấy dữ liệu dashboard:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Trang chủ nhân viên</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <div className="text-indigo-600 text-3xl"><FiDollarSign /></div>
          <div>
            <h2 className="text-gray-500">Doanh số hôm nay</h2>
            <p className="text-2xl font-semibold">{stats.salesToday.toLocaleString()}₫</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <div className="text-green-600 text-3xl"><FiShoppingCart /></div>
          <div>
            <h2 className="text-gray-500">Hóa đơn hôm nay</h2>
            <p className="text-2xl font-semibold">{stats.invoicesToday}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center gap-4">
          <div className="text-red-600 text-3xl"><FiBox /></div>
          <div>
            <h2 className="text-gray-500">Sản phẩm sắp hết</h2>
            <p className="text-2xl font-semibold">{stats.lowStock}</p>
          </div>
        </div>
      </div>

      {/* Shortcut cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Link
          to="/staff-dashboard/sales"
          className="bg-yellow-400 hover:bg-yellow-500 text-white p-6 rounded-lg shadow text-center transition font-semibold"
        >
          Bán hàng trực tiếp
        </Link>
        <Link
          to="/staff-dashboard/inventory"
          className="bg-blue-400 hover:bg-blue-500 text-white p-6 rounded-lg shadow text-center transition font-semibold"
        >
          Tồn kho quầy
        </Link>
        <Link
          to="/staff-dashboard/invoices"
          className="bg-green-400 hover:bg-green-500 text-white p-6 rounded-lg shadow text-center transition font-semibold"
        >
          Hóa đơn bán hàng
        </Link>
        <Link
          to="/staff-dashboard/profile"
          className="bg-gray-400 hover:bg-gray-500 text-white p-6 rounded-lg shadow text-center transition font-semibold"
        >
          Thông tin cá nhân
        </Link>
      </div>

      {/* Nested routes */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow">
        <Outlet />
      </div>
    </div>
  );
}
