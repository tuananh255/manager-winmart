import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function InvoiceList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // số hóa đơn mỗi trang

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders/getall")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Lỗi load hóa đơn:", err))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const currentOrders = orders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  if (loading)
    return <p className="p-6 text-center text-gray-500">Đang tải...</p>;

  return (
    <div className="p-3 sm:p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        📑 Danh sách Hóa đơn bán hàng
      </h1>

      {/* Bảng cho desktop/tablet */}
      <div className="hidden sm:block overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {[
                "#",
                "Khách hàng",
                "Chi nhánh",
                "Tổng tiền",
                "Thanh toán",
                "Trạng thái",
                "Ngày",
                "Hành động",
              ].map((header) => (
                <th
                  key={header}
                  className="px-4 py-2 text-left text-sm font-medium text-gray-700"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentOrders.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="py-4 text-center text-gray-500 font-medium"
                >
                  Chưa có hóa đơn nào
                </td>
              </tr>
            )}
            {currentOrders.map((order, idx) => (
              <tr
                key={order._id}
                className="hover:bg-gray-50 transition duration-150"
              >
                <td className="px-4 py-2">
                  {(currentPage - 1) * itemsPerPage + idx + 1}
                </td>
                <td className="px-4 py-2">{order.customer?.name || "Khách lẻ"}</td>
                <td className="px-4 py-2">{order.branch?.name || "-"}</td>
                <td className="px-4 py-2">{order.totalAmount.toLocaleString()} ₫</td>
                <td className="px-4 py-2">{order.paymentMethod}</td>
                <td
                  className={`px-4 py-2 font-semibold ${
                    order.status === "paid"
                      ? "text-green-600"
                      : order.status === "canceled"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {order.status}
                </td>
                <td className="px-4 py-2">
                  {new Date(order.createdAt).toLocaleString()}
                </td>
                <td className="px-4 py-2">
                  <Link
                    to={`/staff-dashboard/invoices/${order._id}`}
                    className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                  >
                    Xem
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 my-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-sm">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Card cho mobile */}
      <div className="sm:hidden space-y-4">
        {currentOrders.length === 0 && (
          <p className="text-center text-gray-500 font-medium">Chưa có hóa đơn nào</p>
        )}
        {currentOrders.map((order, idx) => (
          <div
            key={order._id}
            className="bg-white shadow rounded-xl p-4 flex flex-col gap-2"
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-lg">
                #{(currentPage - 1) * itemsPerPage + idx + 1}
              </span>
              <span
                className={`text-sm font-semibold px-2 py-1 rounded ${
                  order.status === "paid"
                    ? "bg-green-100 text-green-700"
                    : order.status === "canceled"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {order.status}
              </span>
            </div>
            <p>
              <span className="font-medium">Khách hàng:</span> {order.customer?.name || "Khách lẻ"}
            </p>
            <p>
              <span className="font-medium">Chi nhánh:</span> {order.branch?.name || "-"}
            </p>
            <p>
              <span className="font-medium">Tổng tiền:</span> {order.totalAmount.toLocaleString()} ₫
            </p>
            <p>
              <span className="font-medium">Thanh toán:</span> {order.paymentMethod}
            </p>
            <p>
              <span className="font-medium">Ngày:</span> {new Date(order.createdAt).toLocaleString()}
            </p>
            <div className="mt-2 flex justify-end">
              <Link
                to={`/staff-dashboard/invoices/${order._id}`}
                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
              >
                Xem
              </Link>
            </div>
          </div>
        ))}

        {/* Pagination mobile */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-sm">{currentPage} / {totalPages}</span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
