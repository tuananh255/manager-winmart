import { Link, useLocation, useNavigate } from "react-router-dom";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { Menu, X, Search } from "lucide-react";

const BookIcon = () => (
  <svg
    className="w-4 h-4 text-gray-800"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
    />
  </svg>
);

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { cart } = useCart();
  const { openSignIn } = useClerk();
  const { user } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-[#d32f2f] shadow-lg" : "bg-[#d32f2f]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
        <nav className="flex items-center justify-between py-3 lg:py-4">
          {/* 🛒 Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://vuagaovn.com/upload/1/articles/l_145927174_winmart_logo.png"
              alt="WinMart+"
              width={100}
              height={40}
              className="bg-white rounded-lg p-1.5 shadow-sm h-[40px]"
            />
          </Link>

          {/* 🔍 Search bar */}
          <div className="hidden md:flex items-center bg-white rounded-full overflow-hidden w-[320px] lg:w-[400px] shadow-inner px-3 py-1.5">
            <input
              type="text"
              placeholder="Tìm sản phẩm, thương hiệu..."
              className="flex-1 text-gray-700 text-sm bg-transparent outline-none px-2"
            />
            <button className="p-1.5 bg-[#ffeb3b] rounded-full hover:bg-[#ffe032] transition">
              <Search size={18} className="text-[#d32f2f]" />
            </button>
          </div>

          {/* 💬 Menu desktop */}
          <div className="hidden lg:flex items-center gap-8 text-white font-semibold tracking-wide">
            {[
              { path: "/", label: "TRANG CHỦ" },
              { path: "/danh-muc/tat-ca", label: "SẢN PHẨM" },
              { path: "/gioi-thieu", label: "GIỚI THIỆU" },
              { path: "/lien-he", label: "LIÊN HỆ" },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative group"
              >
                <span className="group-hover:text-yellow-300 transition-all duration-200">
                  {item.label}
                </span>
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-yellow-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* 👤 Actions */}
          <div className="flex items-center gap-4">
            {/* Giỏ hàng */}
            <Link
              to="/gio-hang"
              className="relative text-white hover:text-yellow-200 transition-all"
            >
              <FaShoppingCart className="text-2xl" />
              <span className="absolute -top-1 -right-2 bg-white text-red-600 text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            </Link>

            {/* User */}
            {user ? (
              <UserButton
                appearance={{
                  elements: { userButtonAvatarBox: "border-2 border-white" },
                }}
              >
                <UserButton.MenuItems>
                  <UserButton.Action
                    label="Lịch sử đặt hàng"
                    labelIcon={<BookIcon />}
                    onClick={() => navigate("/lich-su-dat-hang")}
                  />
                </UserButton.MenuItems>
              </UserButton>
            ) : (
              <button
                onClick={openSignIn}
                className="hidden md:block px-5 py-2 bg-white text-[#d32f2f] font-semibold rounded-full hover:bg-gray-100 transition-all"
              >
                Đăng nhập
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-white p-2"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {/* 📱 Mobile Menu */}
        {open && (
          <div className="lg:hidden bg-white text-gray-800 shadow-lg rounded-xl p-5 flex flex-col gap-3 mt-2 animate-fadeIn">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full border border-gray-200 rounded-full px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
            />

            <hr className="my-2" />

            <Link
              to="/"
              className="hover:text-red-600"
              onClick={() => setOpen(false)}
            >
              TRANG CHỦ
            </Link>
            <Link
              to="/danh-muc/tat-ca"
              className="hover:text-red-600"
              onClick={() => setOpen(false)}
            >
              SẢN PHẨM
            </Link>
            <Link
              to="/gioi-thieu"
              className="hover:text-red-600"
              onClick={() => setOpen(false)}
            >
              GIỚI THIỆU
            </Link>
            <Link
              to="/lien-he"
              className="hover:text-red-600"
              onClick={() => setOpen(false)}
            >
              LIÊN HỆ
            </Link>

            {!user && (
              <button
                onClick={openSignIn}
                className="mt-3 bg-[#d32f2f] text-white py-2 rounded-full font-semibold hover:bg-[#b71c1c] transition-all"
              >
                Đăng nhập
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
