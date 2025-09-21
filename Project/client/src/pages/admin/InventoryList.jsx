import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Meta from "../../components/Meta";

export default function InventoryList() {
  const [inventories, setInventories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchInventories();
  }, []);

  const fetchInventories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/inventories/getall");
      setInventories(res.data);
    } catch (err) {
      console.error("Error fetching inventories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/inventories/delete/${id}`);
      toast.error("Tồn kho đã xoá thành công!");
      fetchInventories();
    } catch (err) {
      console.error("Error deleting inventory:", err);
    }
  };

  // Pagination
  const totalPages = Math.ceil(inventories.length / itemsPerPage);
  const currentItems = inventories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  if (loading) return <p className="p-6 text-center text-gray-500">Đang tải...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Meta title="Danh sách tồn kho" keywords='Danh sách tồn kho' />
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Quản lý tồn kho</h1>
        <Link
          to="/admin-dashboard/inventories/add"
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          + Thêm tồn kho
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {["Sản phẩm", "Kho", "Số lượng", "Min Stock", "Hành động"].map((header) => (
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
            {currentItems.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-500">
                  Không có tồn kho nào.
                </td>
              </tr>
            )}
            {currentItems.map((inv) => (
              <tr key={inv._id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2">{inv.product?.name}</td>
                <td className="px-4 py-2">{inv.warehouse?.name}</td>
                <td className="px-4 py-2">{inv.quantity}</td>
                <td className="px-4 py-2">{inv.minStock}</td>
                <td className="px-4 py-2 flex gap-2 justify-center">
                  <Link
                    to={`/admin-dashboard/inventories/${inv._id}`}
                    className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  >
                    Sửa
                  </Link>
                  <button
                    onClick={() => handleDelete(inv._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Xóa
                  </button>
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
