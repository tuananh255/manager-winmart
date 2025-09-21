import React, { useState } from "react";
import { Link } from "react-router-dom";

const initialCart = [
  {
    id: 1,
    name: "Táo Mỹ",
    price: 45000,
    quantity: 2,
    image: "https://cdn.winmart.vn/apple.jpg",
  },
  {
    id: 2,
    name: "Sữa Vinamilk",
    price: 32000,
    quantity: 1,
    image: "https://cdn.winmart.vn/milk.jpg",
  },
];

export default function Cart() {
  const [cart, setCart] = useState(initialCart);

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-red-600 mb-6">🛒 Giỏ hàng của bạn</h1>

      {cart.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-lg text-gray-600">Giỏ hàng đang trống.</p>
          <Link
            to="/"
            className="mt-4 inline-block px-6 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700"
          >
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-6">
          {/* Danh sách sản phẩm */}
          <div className="col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white shadow-md rounded-lg p-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-md object-cover"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-red-600 font-bold">
                      {item.price.toLocaleString()} đ
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>

                <p className="font-semibold text-gray-700 w-24 text-right">
                  {(item.price * item.quantity).toLocaleString()} đ
                </p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Tóm tắt đơn hàng */}
          <div className="col-span-4 bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Tóm tắt đơn hàng</h2>
            <div className="flex justify-between mb-2">
              <span>Tạm tính:</span>
              <span>{total.toLocaleString()} đ</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Phí vận chuyển:</span>
              <span className="text-green-600">Miễn phí</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Tổng cộng:</span>
              <span className="text-red-600">
                {total.toLocaleString()} đ
              </span>
            </div>
            <button className="mt-6 w-full bg-yellow-400 text-red-700 font-bold py-3 rounded-lg hover:bg-yellow-300">
              Thanh toán ngay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
