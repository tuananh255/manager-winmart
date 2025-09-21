import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { User, LogOut } from "lucide-react";

export default function HeaderAdmin() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/manager-login");
  };

  const navLinks = [
    { name: "Dashboard", path: "/admin-dashboard" },
    { name: "Sản phẩm", path: "/admin-dashboard/products" },
    { name: "Kho hàng", path: "/admin-dashboard/warehouses" },
    { name: "Khách hàng", path: "/admin-dashboard/customers" },
    { name: "Báo cáo", path: "/admin-dashboard/reports" },
  ];

  return (
    <header className="bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link to="/admin-dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shadow-md">
            <span className="text-gray-900 font-bold text-lg">W</span>
          </div>
          <div className="flex flex-col leading-tight">
            <h1 className="text-white font-extrabold text-xl sm:text-2xl">WINMART</h1>
            <span className="text-gray-300 text-sm hidden sm:block">Quản lý Admin</span>
          </div>
        </Link>

        {/* Navigation menu */}
        <nav className="hidden md:flex items-center gap-6 ml-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-gray-200 font-medium hover:text-white transition-colors relative"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* User dropdown */}
        {user && (
          <div className="relative ml-auto" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 px-4 py-2 rounded-full bg-gray-100 hover:shadow-lg transition-shadow"
            >
              <img
                src={user.imageUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"}
                alt={user.name}
                className="w-10 h-10 rounded-full border-2 border-orange-400 object-cover"
              />
              <span className="font-semibold text-gray-900">{user.name}</span>
            </button>

            {open && (
              <ul className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden animate-fade-in">
                <li>
                  <Link
                    to="/admin-dashboard/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-5 py-3 hover:bg-gray-100 transition font-medium rounded-lg"
                  >
                    <User size={18} className="text-orange-400" /> Hồ sơ
                  </Link>
                </li>
                <li
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-5 py-3 hover:bg-red-100 cursor-pointer transition text-red-500 font-medium rounded-lg"
                >
                  <LogOut size={18} /> Đăng xuất
                </li>
              </ul>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
