import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Meta from "../../components/Meta";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [inventories, setInventories] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Load products & inventory
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [prodRes, invRes] = await Promise.all([
        axios.get("http://localhost:5000/api/products/getall"),
        axios.get("http://localhost:5000/api/inventories/getall"),
      ]);

      setProducts(prodRes.data);

      // Map inventory theo productId
      const invMap = {};
      invRes.data.forEach(inv => {
        const prodId = inv.product._id;
        if (!invMap[prodId]) invMap[prodId] = [];
        invMap[prodId].push({
          warehouse: inv.warehouse?.name,
          quantity: inv.quantity,
        });
      });
      setInventories(invMap);

    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/delete/${id}`);
      toast.success("Sản phẩm đã xoá thành công!");
      fetchData();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const currentProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Meta title="Danh sách sản phẩm" keywords='Danh sách sản phẩm' />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Danh sách sản phẩm</h1>
        <Link
          to="/admin-dashboard/products/add"
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          + Thêm sản phẩm
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {["Ảnh", "Tên", "Danh mục", "Giá bán", "Đơn vị", "Tồn kho", "Hành động"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-4 py-2 text-left text-sm font-medium text-gray-700"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentProducts.length === 0 && (
              <tr>
                <td colSpan="7" className="py-6 text-center text-gray-500">
                  Không có sản phẩm nào.
                </td>
              </tr>
            )}
            {currentProducts.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2 text-center">
                  {p.images?.length ? (
                    <div className="flex gap-1 justify-center">
                      {p.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={p.name}
                          className="w-14 h-14 object-cover rounded"
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </td>
                <td className="px-4 py-2 font-medium">{p.name}</td>
                <td className="px-4 py-2">{p.category?.name}</td>
                <td className="px-4 py-2">{p.price?.toLocaleString()} ₫</td>
                <td className="px-4 py-2">{p.unit}</td>
                <td className="px-4 py-2">
                  {inventories[p._id]?.length > 0 ? (
                    inventories[p._id].map((s, idx) => (
                      <div key={idx}>
                        <span className="font-medium">{s.warehouse}:</span> {s.quantity}
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-400">Chưa có tồn kho</span>
                  )}
                </td>
                <td className="px-4 py-2 text-center">
                  <div className="flex gap-2 justify-center">
                    <Link
                      to={`/admin-dashboard/products/${p._id}`}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Xóa
                    </button>
                  </div>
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
