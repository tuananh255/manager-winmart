import React, { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/branches/getall")
      .then((res) => setBranches(res.data))
      .catch((err) => console.error("Lỗi khi lấy chi nhánh:", err));
  }, []);

  const handleOrder = async () => {
    if (!selectedBranch) return alert("Vui lòng chọn chi nhánh");
    if (cart.length === 0) return alert("Giỏ hàng trống");

    setLoading(true);

    const orderData = {
      customer: {
        clerkId: user.id,
        name: user.fullName,
        email: user.primaryEmailAddress?.emailAddress,
      },
      branch: selectedBranch,
      products: cart.map((item) => ({
        product: item._id,
        quantity: item.quantity || 1,
        price: item.price,
      })),
      totalAmount,
      paymentMethod,
    };

    try {
      if (paymentMethod === "cash") {
        await axios.post("http://localhost:5000/api/orders/create", orderData);
        clearCart();
        navigate("/thanh-toan-thanh-cong");
      } else if (paymentMethod === "momo") {
        const res = await axios.post("http://localhost:5000/api/momo/create", {
          amount: totalAmount,
          orderInfo: "Thanh toán đơn hàng VinMart",
          ...orderData,
        });

        if (res.data?.payUrl) {
          window.location.href = res.data.payUrl;
        } else {
          alert("Không nhận được link thanh toán từ MoMo!");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi khi tạo đơn hàng!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8 bg-red-50/40">
      {/* Cột trái */}
      <div className="lg:col-span-2 space-y-6">
        {/* Thông tin khách hàng */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-red-100">
          <h2 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
            🧾 Thông tin khách hàng
          </h2>
          <div className="space-y-2 text-gray-700">
            <p><strong>👤 Họ tên:</strong> {user?.fullName}</p>
            <p><strong>📧 Email:</strong> {user?.primaryEmailAddress?.emailAddress}</p>
          </div>
        </div>

        {/* Chọn chi nhánh */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-red-100">
          <h2 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
            🏬 Chọn chi nhánh nhận hàng
          </h2>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 text-gray-700"
          >
            <option value="">-- Chọn chi nhánh --</option>
            {branches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name} - {b.address}
              </option>
            ))}
          </select>
        </div>

        {/* Phương thức thanh toán */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-red-100">
          <h2 className="text-2xl font-bold text-red-700 mb-4 flex items-center gap-2">
            💳 Phương thức thanh toán
          </h2>
          <div className="space-y-3">
            {["cash", "momo"].map((method) => (
              <label
                key={method}
                className={`flex items-center gap-3 border rounded-lg p-3 cursor-pointer transition ${
                  paymentMethod === method ? "bg-red-50 border-red-500" : "hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                {method === "cash" && "💵 Thanh toán khi nhận hàng"}
                {method === "momo" && "📱 Thanh toán qua MoMo"}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Cột phải */}
      <div className="bg-white shadow-xl rounded-2xl p-6 border border-red-100 h-fit sticky top-10">
        <h2 className="text-2xl font-bold text-red-700 mb-4">
          🛒 Giỏ hàng của bạn
        </h2>

        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b pb-3 last:border-b-0"
            >
              <img
                src={item.image || "/no-image.png"}
                alt={item.name}
                className="w-16 h-16 rounded-lg object-cover border border-gray-200"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-500">
                  SL: {item.quantity || 1}
                </p>
              </div>
              <p className="font-semibold text-red-600">
                {(item.price * (item.quantity || 1)).toLocaleString()} đ
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t pt-4">
          <div className="flex justify-between text-lg font-semibold">
            <span>Tổng cộng:</span>
            <span className="text-red-700 text-xl">
              {totalAmount.toLocaleString()} đ
            </span>
          </div>
          <button
            onClick={handleOrder}
            disabled={loading}
            className={`mt-5 w-full ${
              loading ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"
            } text-white py-3 rounded-xl font-bold transition transform hover:scale-[1.02]`}
          >
            {loading
              ? "Đang xử lý..."
              : paymentMethod === "momo"
              ? "📱 Thanh toán MoMo"
              : "✅ Đặt hàng"}
          </button>
        </div>
      </div>
    </div>
  );
}
