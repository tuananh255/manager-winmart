import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function InvoiceDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/orders/${id}?populate=true`)
      .then((res) => setOrder(res.data))
      .catch((err) => console.error("Lỗi load chi tiết hóa đơn:", err));
  }, [id]);

  if (!order) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-500 animate-pulse">Đang tải chi tiết hóa đơn...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
          🧾 Hóa đơn <span className="text-gray-500 text-lg">#{order._id.slice(-6)}</span>
        </h1>
        <Link
          to="/staff-dashboard/invoices"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
        >
          ← Quay lại
        </Link>
      </div>

      {/* Invoice Card */}
      <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
        {/* Thông tin chung */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
          <p>
            <span className="font-medium text-gray-600">Khách hàng:</span>{" "}
            <span className="font-semibold">{order.customer?.name || "Khách lẻ"}</span>
          </p>
          <p>
            <span className="font-medium text-gray-600">Chi nhánh:</span>{" "}
            {order.branch?.name || "-"}
          </p>
          <p>
            <span className="font-medium text-gray-600">Ngày tạo:</span>{" "}
            {new Date(order.createdAt).toLocaleString()}
          </p>
          <p>
            <span className="font-medium text-gray-600">Phương thức thanh toán:</span>{" "}
            <span className="capitalize">{order.paymentMethod}</span>
          </p>
          <p>
            <span className="font-medium text-gray-600">Trạng thái:</span>{" "}
            <span
              className={`px-2 py-1 rounded-full text-xs sm:text-sm font-semibold ${
                order.status === "paid"
                  ? "bg-green-100 text-green-700"
                  : order.status === "pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {order.status}
            </span>
          </p>
        </div>

        {/* Sản phẩm */}
        <div>
          <h2 className="font-semibold text-lg mb-3 text-gray-700">Sản phẩm</h2>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[600px] text-sm sm:text-base">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="py-2 px-3 text-left">Tên sản phẩm</th>
                  <th className="py-2 px-3 text-center">Số lượng</th>
                  <th className="py-2 px-3 text-right">Đơn giá</th>
                  <th className="py-2 px-3 text-right">Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map((p) => (
                  <tr
                    key={p.product._id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-2 px-3">{p.product.name}</td>
                    <td className="py-2 px-3 text-center">{p.quantity}</td>
                    <td className="py-2 px-3 text-right">
                      {p.price.toLocaleString()} ₫
                    </td>
                    <td className="py-2 px-3 text-right font-medium">
                      {(p.price * p.quantity).toLocaleString()} ₫
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tổng tiền */}
        <div className="flex justify-end">
          <p className="text-xl font-bold text-gray-800">
            Tổng tiền:{" "}
            <span className="text-green-600">{order.totalAmount.toLocaleString()} ₫</span>
          </p>
        </div>

        {/* Action */}
        <div className="flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={() => window.print()}
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            In hóa đơn
          </button>
        </div>
      </div>
    </div>
  );
}
