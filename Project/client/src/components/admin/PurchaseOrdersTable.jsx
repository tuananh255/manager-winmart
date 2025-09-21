export default function PurchaseOrdersTable({ orders, loading, onEdit, onDelete }) {
  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (orders.length === 0) return <p>Chưa có đơn nhập nào.</p>;

  return (
    <div className="overflow-x-auto border rounded">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Mã đơn</th>
            <th className="border p-2">Nhà cung cấp</th>
            <th className="border p-2">Tổng tiền</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Ngày tạo</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-gray-50">
              <td className="border p-2">{order._id}</td>
              <td className="border p-2">{order.supplier?.name}</td>
              <td className="border p-2">
                {order.totalAmount.toLocaleString()} ₫
              </td>
              <td className="border p-2">
                <span
                  className={`px-2 py-1 rounded text-white ${
                    order.status === "completed"
                      ? "bg-green-600"
                      : "bg-yellow-500"
                  }`}
                >
                  {order.status}
                </span>
              </td>
              <td className="border p-2">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
              <td className="border p-2 text-center">
                <button
                  className="px-3 py-1 bg-blue-500 text-white rounded mr-2 hover:bg-blue-600"
                  onClick={() => onEdit(order)}
                >
                  Sửa
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  onClick={() => onDelete(order._id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
