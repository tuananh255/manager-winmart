import React from "react";
import { Link } from "react-router-dom";
import Meta from "../../components/Meta";
import BreadCrumbs from "../../components/Auth/BreadCrumbs";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQty } = useCart();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-sans bg-[#f8f8f8] min-h-screen">
      <Meta title="Giỏ hàng" description="Giỏ hàng của bạn tại WinMart" />
      <BreadCrumbs product="Giỏ hàng" />

      {/* Tiêu đề */}
      <h2 className="text-3xl font-bold mb-8 text-[#d70018] tracking-wide flex items-center gap-2">
        🛒 Giỏ hàng của bạn
      </h2>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-sm border border-gray-200">
          <p className="text-6xl mb-4">🛒</p>
          <p className="text-gray-800 text-lg font-semibold">
            Giỏ hàng của bạn đang trống
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Hãy thêm sản phẩm để bắt đầu mua sắm nhé!
          </p>
          <Link
            to="/"
            className="mt-6 px-8 py-3 bg-[#d70018] text-white rounded-md font-semibold hover:bg-[#b80014] transition-all duration-200"
          >
            Mua ngay
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          {/* Danh sách sản phẩm */}
          <div className="lg:col-span-7 space-y-5">
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-5 p-5 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-all"
              >
                {/* Ảnh sản phẩm */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-contain rounded-md border border-gray-100 bg-white"
                />

                {/* Thông tin sản phẩm */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-base leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-[#d70018] font-bold text-lg mt-1">
                    {item.price.toLocaleString()}₫
                  </p>

                  {/* Số lượng */}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-sm text-gray-600">Số lượng:</span>
                    <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
                      <button
                        onClick={() =>
                          updateQty(item._id, (item.quantity || 1) - 1)
                        }
                        className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-medium">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          updateQty(item._id, (item.quantity || 1) + 1)
                        }
                        className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tổng + Xóa */}
                <div className="text-right min-w-[120px]">
                  <p className="font-bold text-[#d70018] text-lg mb-3">
                    {(item.price * (item.quantity || 1)).toLocaleString()}₫
                  </p>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-sm text-gray-500 hover:text-[#d70018] transition"
                  >
                    🗑 Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Thanh toán */}
          <div className="lg:col-span-3 p-7 bg-white rounded-xl shadow-sm border border-gray-200 h-fit space-y-6">
            <h3 className="text-xl font-bold text-[#d70018] border-b border-gray-200 pb-3">
              Tóm tắt đơn hàng
            </h3>

            <div className="flex justify-between text-gray-700">
              <span>Tạm tính</span>
              <span>{subtotal.toLocaleString()}₫</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Giảm giá</span>
              <span>0₫</span>
            </div>
            <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-800">
              <span>Tổng cộng</span>
              <span className="text-[#d70018]">
                {subtotal.toLocaleString()}₫
              </span>
            </div>

            <Link
              to="/thanh-toan"
              className="block w-full bg-[#d70018] text-white text-center py-3 rounded-md font-semibold hover:bg-[#b80014] transition transform hover:scale-[1.02]"
            >
              🛍 Tiến hành thanh toán
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
  