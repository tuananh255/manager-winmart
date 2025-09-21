import { Outlet, Link, useLocation } from "react-router-dom";
import { menuAdmin } from "../../data";
import HeaderAdmin from "./HeaderAdmin";

export default function AdminLayoutDashboard() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <HeaderAdmin />

      <div className="flex flex-1">
        {/* Sidebar */}
        <nav className="w-60 min-h-screen bg-orange-50 border-r border-orange-200 p-4 flex flex-col gap-2">
          {menuAdmin.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-md font-medium transition-colors duration-200 border-l-4 ${
                  location.pathname === item.path
                    ? "bg-white text-orange-700 border-orange-500 shadow-sm"
                    : "text-orange-800 border-transparent hover:bg-white hover:text-orange-600 hover:border-orange-400"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Main content */}
        <main className="flex-1 p-6 bg-white rounded-tl-3xl">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
