import React from "react";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-red-600 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Cột 1 - Logo + Giới thiệu */}
        <div>
           <Link to='/'>
                <img className='bg-white' src="https://datax-talent.basecdn.net/winmart/dept/winmart+.png" alt="logo" width={157} height={40}/>
            </Link>
          <p className="mt-3 text-sm text-white/90">
            Hệ thống siêu thị WinMart mang đến trải nghiệm mua sắm tiện lợi,
            an toàn và chất lượng cho mọi gia đình Việt.
          </p>
        </div>

        {/* Cột 2 - Về chúng tôi */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-yellow-400">
            Về chúng tôi
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Giới thiệu</a></li>
            <li><a href="#" className="hover:underline">Hệ thống siêu thị</a></li>
            <li><a href="#" className="hover:underline">Tuyển dụng</a></li>
          </ul>
        </div>

        {/* Cột 3 - Hỗ trợ khách hàng */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-yellow-400">
            Hỗ trợ khách hàng
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Chính sách đổi trả</a></li>
            <li><a href="#" className="hover:underline">Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="hover:underline">Câu hỏi thường gặp</a></li>
          </ul>
        </div>

        {/* Cột 4 - Liên hệ */}
        <div>
          <h3 className="font-semibold text-lg mb-3 text-yellow-400">
            Liên hệ
          </h3>
          <p className="text-sm">Hotline: 1900 1900</p>
          <p className="text-sm">Email: support@winmart.vn</p>

          {/* Mạng xã hội */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-yellow-400">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <FaYoutube size={20} />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bản quyền */}
      <div className="bg-red-700 text-center py-3 text-sm text-white/80">
        © 2025 WinMart. Tất cả các quyền được bảo lưu.
      </div>
    </footer>
  );
}
