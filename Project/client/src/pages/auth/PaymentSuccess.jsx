import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Home, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-50 flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white shadow-xl rounded-3xl max-w-lg w-full text-center border border-red-100 p-8 relative overflow-hidden"
      >
        {/* Hiệu ứng ánh sáng */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-100 via-transparent to-red-100 opacity-30 animate-pulse"></div>

        {/* Icon thành công */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <div className="bg-red-100 p-4 rounded-full border-4 border-red-500">
            <CheckCircle2 className="text-red-600 w-16 h-16" />
          </div>
        </motion.div>

        {/* Tiêu đề */}
        <h1 className="text-3xl font-bold text-red-700 mb-3">
          Thanh toán thành công!
        </h1>

        {/* Mô tả */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Cảm ơn bạn đã mua sắm tại{" "}
          <span className="font-semibold text-red-600">VinMart</span> ❤️  
          Đơn hàng của bạn đã được ghi nhận và đang được xử lý.
        </p>

        {/* Hóa đơn tóm tắt */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-left mb-8">
          <h3 className="font-semibold text-red-700 text-lg mb-3 flex items-center gap-2">
            🧾 Thông tin đơn hàng
          </h3>
          <div className="space-y-2 text-gray-700 text-sm">
            <p>
              <span className="font-medium">Mã đơn hàng:</span>{" "}
              #ORD{Math.floor(Math.random() * 90000 + 10000)}
            </p>
            <p>
              <span className="font-medium">Thời gian:</span>{" "}
              {new Date().toLocaleString("vi-VN")}
            </p>
            <p>
              <span className="font-medium">Phương thức:</span> MoMo / Tiền mặt
            </p>
            <p>
              <span className="font-medium">Trạng thái:</span>{" "}
              <span className="text-red-600 font-semibold">Đã thanh toán</span>
            </p>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/lich-su-dat-hang"
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition transform hover:scale-[1.02]"
          >
            <ShoppingBag size={18} /> Xem đơn hàng
          </Link>
          <Link
            to="/"
            className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl shadow-md transition transform hover:scale-[1.02]"
          >
            <Home size={18} /> Về trang chủ
          </Link>
        </div>

        {/* Footer cảm ơn */}
        <p className="mt-10 text-xs text-gray-400">
          © {new Date().getFullYear()} VinMart — Cảm ơn bạn đã tin tưởng mua sắm ❤️
        </p>
      </motion.div>
    </div>
  );
}
