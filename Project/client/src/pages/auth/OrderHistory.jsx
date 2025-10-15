import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  CheckCircle,
  Clock,
  XCircle,
  Package,
  Store,
  CreditCard,
} from "lucide-react";

export default function OrderHistory() {
  const [filter, setFilter] = useState("Tất cả");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatStatus = (status) => {
    const s = status?.trim().toLowerCase();
    switch (s) {
      case "đã giao":
      case "paid":
        return "Đã giao";
      case "đang xử lý":
      case "processing":
      case "pending":
        return "Đang xử lý";
      case "đã hủy":
      case "canceled":
      case "cancelled":
        return "Đã hủy";
      default:
        return "Không rõ";
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/getall");
        const formattedOrders = res.data.map((o) => ({
          id: o._id,
          date: new Date(o.createdAt).toLocaleDateString("vi-VN"),
          status: formatStatus(o.status),
          total: o.totalAmount,
          branch: o.branch?.name || "Không xác định",
          paymentMethod: o.paymentMethod || "Chưa rõ",
          items: o.products.map((p) => ({
            name: p.product?.name,
            img: p.product?.images?.[0] || "https://via.placeholder.com/120",
            qty: p.quantity,
            price: p.price,
          })),
        }));
        setOrders(formattedOrders);
      } catch (error) {
        console.error("Lỗi khi lấy đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const statusStyle = {
    "Đã giao": {
      icon: <CheckCircle className="w-4 h-4 text-green-600" />,
      color: "bg-green-50 text-green-700 border-green-300",
    },
    "Đang xử lý": {
      icon: <Clock className="w-4 h-4 text-yellow-600" />,
      color: "bg-yellow-50 text-yellow-700 border-yellow-300",
    },
    "Đã hủy": {
      icon: <XCircle className="w-4 h-4 text-red-600" />,
      color: "bg-red-50 text-red-700 border-red-300",
    },
    "Không rõ": {
      icon: <Package className="w-4 h-4 text-gray-600" />,
      color: "bg-gray-50 text-gray-700 border-gray-300",
    },
  };

  const filteredOrders =
    filter === "Tất cả" ? orders : orders.filter((o) => o.status === filter);

  if (loading)
    return (
      <div className="flex justify-center items-center h-60 text-gray-600">
        <Clock className="w-6 h-6 animate-spin mr-2" /> Đang tải đơn hàng...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 bg-[#fffaf9] min-h-screen font-[Inter]">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm">
        <Link to="/" className="text-[#d82626] hover:underline font-medium">
          Trang chủ
        </Link>{" "}
        /{" "}
        <span className="text-gray-700 font-semibold">Lịch sử đơn hàng</span>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-[#d82626] mb-8 flex items-center gap-2">
        <Package className="w-8 h-8 text-[#d82626]" />
        Lịch sử đơn hàng
      </h1>

      {/* Filter */}
      <div className="flex flex-wrap gap-3 mb-8">
        {["Tất cả", "Đang xử lý", "Đã giao", "Đã hủy"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-6 py-2 rounded-full font-medium border text-sm transition-all duration-200 ${
              filter === s
                ? "bg-[#d82626] text-white border-[#d82626] shadow-md"
                : "bg-white text-gray-700 border-gray-300 hover:bg-[#fff0f0]"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Orders */}
      {filteredOrders.length === 0 ? (
        <div className="text-center mt-20">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
            alt="Empty"
            className="w-32 mx-auto mb-4 opacity-80"
          />
          <p className="text-gray-500 text-lg">
            Bạn chưa có đơn hàng nào.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 border-b bg-[#fff3f3]">
                <div className="space-y-1">
                  <p className="font-semibold text-gray-800">
                    Mã đơn hàng:{" "}
                    <span className="text-[#d82626]">{order.id}</span>
                  </p>
                  <p className="text-sm text-gray-500">
                    Ngày đặt: {order.date}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Store className="w-4 h-4" /> {order.branch}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <CreditCard className="w-4 h-4" /> {order.paymentMethod}
                  </p>
                </div>
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium mt-3 sm:mt-0 ${
                    statusStyle[order.status]?.color ||
                    statusStyle["Không rõ"].color
                  }`}
                >
                  {statusStyle[order.status]?.icon}
                  {order.status}
                </div>
              </div>

              {/* Products */}
              <div>
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col sm:flex-row items-center gap-4 p-5 hover:bg-[#fffafa] transition"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-24 h-24 object-contain border rounded-xl bg-white shadow-sm"
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <p className="font-medium text-gray-800 text-sm sm:text-base">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Số lượng: {item.qty}
                      </p>
                    </div>
                    <p className="text-[#d82626] font-semibold text-sm sm:text-base">
                      {item.price.toLocaleString()}₫
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-t bg-[#fff3f3]">
                <p className="font-semibold text-gray-800">
                  Tổng tiền:{" "}
                  <span className="text-[#d82626] text-lg font-bold">
                    {order.total.toLocaleString()}₫
                  </span>
                </p>
                {/* <Link
                  to={`/don-hang/${order.id}`}
                  className="bg-[#d82626] text-white font-medium px-6 py-2.5 rounded-xl hover:bg-[#b31f1f] transition w-full sm:w-auto text-center"
                >
                  Xem chi tiết
                </Link> */}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
