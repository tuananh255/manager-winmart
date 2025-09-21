import { useEffect, useState } from "react";
import axios from "axios";
import Meta from "../../components/Meta";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Key } from "lucide-react";

export default function LoginAdmin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form,
        { withCredentials: true }
      );
      const user = res.data.employee;
      sessionStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") window.location.href = "/admin-dashboard";
      else if (user.role === "manager") window.location.href = "/manager-dashboard";
      else window.location.href = "/staff-dashboard";

      toast.success(`Đăng nhập thành công ${user.role}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Đăng nhập thất bại!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.role === "admin") navigate("/admin-dashboard", { replace: true });
      else if (user.role === "teacher") navigate("/giang-vien-dashboard", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50 relative">
      <Meta title="Đăng nhập WinMart" description="Đăng nhập hệ thống quản lý WinMart" />

      {/* Background gradient đỏ-cam dịu */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-orange-400 opacity-80"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 p-6">
        {/* Illustration */}
        <div className="hidden md:flex flex-col items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3103/3103446.png"
            alt="WinMart"
            className="w-64 h-64 object-contain animate-fadeIn"
          />
          <p className="mt-4 text-white text-center max-w-xs font-medium text-lg">
            Hệ thống quản lý WinMart – nhanh chóng, tiện lợi và hiệu quả
          </p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl shadow-2xl w-80 md:w-96 p-10 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Đăng nhập hệ thống
          </h2>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            {/* Email input */}
            <div className="flex items-center border border-gray-300 rounded-xl px-4 h-12 focus-within:ring-2 focus-within:ring-red-400 transition">
              <User className="text-gray-400 mr-2" />
              <input
                type="text"
                name="email"
                placeholder="Email hoặc tên đăng nhập"
                value={form.email}
                onChange={handleChange}
                className="outline-none w-full text-gray-700 placeholder-gray-400 bg-transparent"
                required
              />
            </div>

            {/* Password input */}
            <div className="flex items-center border border-gray-300 rounded-xl px-4 h-12 focus-within:ring-2 focus-within:ring-red-400 transition">
              <Key className="text-gray-400 mr-2" />
              <input
                type="password"
                name="password"
                placeholder="Mật khẩu"
                value={form.password}
                onChange={handleChange}
                className="outline-none w-full text-gray-700 placeholder-gray-400 bg-transparent"
                required
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:opacity-95 text-white h-12 rounded-xl font-semibold shadow-md transition"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <p className="mt-6 text-gray-500 text-sm text-center">
            Hệ thống quản lý WinMart – hiệu quả, nhanh chóng và đáng tin cậy
          </p>
        </div>
      </div>
    </div>
  );
}
