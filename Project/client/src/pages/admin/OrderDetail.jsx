import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/orders/${id}?populate=true`).then(res => setOrder(res.data));
  }, [id]);

  const handleStatusChange = async (status) => {
  try {
    let res;
    if (status === "canceled") {
      res = await axios.put(`http://localhost:5000/api/orders/${id}/cancel`);
    } else {
      res = await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status });
    }
    setOrder(res.data.order);
  } catch (err) {
    console.error("Lỗi cập nhật trạng thái:", err);
  }
};


  if (!order) return <p>Đang tải...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Chi tiết đơn hàng</h1>
        <Link
          to="/admin-dashboard/orders"
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Quay lại
        </Link>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md space-y-4 max-w-3xl">
        <p><strong>Khách hàng:</strong> {order.customer?.name || "Khách lẻ"}</p>
        <p><strong>Chi nhánh:</strong> {order.branch?.name || "-"}</p>
        <p><strong>Tổng tiền:</strong> {order.totalAmount.toLocaleString()} ₫</p>
        <p><strong>Phương thức thanh toán:</strong> {order.paymentMethod}</p>
        <p><strong>Trạng thái:</strong> {order.status}</p>

        <div>
          <strong>Sản phẩm:</strong>
          <ul className="list-disc ml-5">
            {order.products.map(p => (
              <li key={p.product._id}>
                {p.product.name} x {p.quantity} - {p.price.toLocaleString()} ₫
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3 mt-4">
          {order.status !== "paid" && (
            <button
              onClick={() => handleStatusChange("paid")}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Đã thanh toán
            </button>
          )}
          {order.status !== "canceled" && (
            <button
              onClick={() => handleStatusChange("canceled")}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Hủy đơn
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
