import React from "react";
import { FaHandshake, FaCheckCircle, FaShoppingCart, FaSmile } from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-yellow-50">
      {/* Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 py-16 text-center text-white relative overflow-hidden">
        <h1 className="text-5xl font-extrabold drop-shadow-lg">Về WinMart</h1>
        <p className="mt-3 text-yellow-300 text-xl">
          Hệ thống siêu thị hàng đầu Việt Nam – Tiện lợi, Chất lượng, Uy tín
        </p>
        <div className="absolute top-0 right-0 opacity-20">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Vinmart_logo.svg/2560px-Vinmart_logo.svg.png"
            alt="WinMart Logo"
            className="w-60"
          />
        </div>
      </div>

      {/* Nội dung */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Giới thiệu */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-red-600 mb-4">Giới thiệu</h2>
          <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
            WinMart (tiền thân là VinMart) là hệ thống siêu thị và cửa hàng tiện
            lợi hàng đầu Việt Nam, cung cấp đa dạng các mặt hàng tiêu dùng, thực
            phẩm tươi sống, đồ gia dụng và nhiều sản phẩm chất lượng khác.  
            Với phương châm{" "}
            <span className="font-semibold text-red-600">"Tất cả vì khách hàng"</span>, 
            chúng tôi cam kết mang lại trải nghiệm mua sắm hiện đại, an toàn và
            tiện lợi cho mọi gia đình Việt.
          </p>
        </div>

        {/* Giá trị cốt lõi */}
        <h2 className="text-3xl font-bold text-center text-red-600 mb-8">
          Giá trị cốt lõi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaHandshake className="text-red-600 text-5xl mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-600">Uy tín</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Cam kết sản phẩm chính hãng, dịch vụ đáng tin cậy.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaCheckCircle className="text-red-600 text-5xl mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-600">Chất lượng</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Sản phẩm đảm bảo an toàn, nguồn gốc rõ ràng.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaShoppingCart className="text-red-600 text-5xl mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-600">Tiện lợi</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Mua sắm nhanh chóng, hệ thống siêu thị phủ rộng khắp.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 text-center">
            <FaSmile className="text-red-600 text-5xl mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-600">Phục vụ tận tâm</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Nhân viên thân thiện, hỗ trợ khách hàng mọi lúc.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Trải nghiệm mua sắm tại WinMart ngay hôm nay!
          </h2>
          <button className="cursor-pointer px-10 py-3 bg-yellow-400 text-red-700 font-bold rounded-full shadow-lg hover:bg-yellow-300 transition duration-300">
            Khám phá sản phẩm
          </button>
        </div>
      </div>
    </div>
  );
}
