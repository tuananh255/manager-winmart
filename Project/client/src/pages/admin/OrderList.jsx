import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Meta from "../../components/Meta";
import toast from "react-hot-toast";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders/getall");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  // 🟩 Hàm cập nhật trạng thái
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
        status: newStatus,
      });
      toast.success("Cập nhật trạng thái thành công!");
      // Cập nhật lại danh sách
      fetchOrders();
    } catch (error) {
      console.error("Lỗi cập nhật trạng thái:", error);
      toast.error("Cập nhật thất bại!");
    }
  };

  const totalPages = Math.ceil(orders.length / itemsPerPage);
  const currentOrders = orders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Meta title="Danh sách đơn hàng" keywords="Danh sách đơn hàng" />
      <h1 className="text-2xl sm:text-3xl font-bold mb-4">Quản lý đơn hàng</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {[
                "#",
                "Khách hàng",
                "Chi nhánh",
                "Sản phẩm",
                "Tổng tiền",
                "Trạng thái",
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
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  Chưa có đơn hàng nào
                </td>
              </tr>
            )}

            {currentOrders.map((order, idx) => (
              <tr key={order._id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2">
                  {(currentPage - 1) * itemsPerPage + idx + 1}
                </td>
                <td className="px-4 py-2">{order.customer?.name || "Khách lẻ"}</td>
                <td className="px-4 py-2">{order.branch?.name || "-"}</td>
                <td className="px-4 py-2">
                  {order.products.map((p) => (
                    <div key={p.product._id}>
                      {p.product.name} x {p.quantity}
                    </div>
                  ))}
                </td>
                <td className="px-4 py-2">
                  {order.totalAmount.toLocaleString()} ₫
                </td>

                {/* 🟩 Cập nhật trạng thái */}
                <td className="px-4 py-2">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className={`border rounded px-2 py-1 text-sm ${
                      order.status === "Đang xử lý"
                        ? "bg-yellow-100 text-yellow-800"
                        : order.status === "Đã giao"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    <option value="Đang xử lý">Đang xử lý</option>
                    <option value="Đã giao">Đã giao</option>
                    <option value="Đã hủy">Đã hủy</option>
                  </select>
                </td>

                <td className="px-4 py-2">
                  <Link
                    to={`/admin-dashboard/orders/${order._id}`}
                    className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
                  >
                    Xem
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === idx + 1
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {idx + 1}
            </button>
          ))}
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
  );
}
