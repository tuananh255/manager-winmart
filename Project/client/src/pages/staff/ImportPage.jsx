import { useEffect, useState } from "react";
import axios from "axios";
import { FiTrash2 } from "react-icons/fi";

// Phiếu nhập hàng với pagination
export default function ImportPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [importList, setImportList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // số sản phẩm mỗi trang

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/getall");
        setProducts(res.data);
      } catch (err) {
        console.error("Lỗi lấy sản phẩm:", err);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const addToImportList = (product) => {
    setImportList((prev) => {
      const exist = prev.find((p) => p._id === product._id);
      if (exist) {
        return prev.map((p) =>
          p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromList = (id) => {
    setImportList((prev) => prev.filter((p) => p._id !== id));
  };

  const changeQuantity = (id, qty) => {
    setImportList((prev) =>
      prev.map((p) => (p._id === id ? { ...p, quantity: qty } : p))
    );
  };

  const totalItems = importList.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmitImport = async () => {
    try {
      const payload = {
        items: importList.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
      };
      await axios.post("http://localhost:5000/api/warehouses/import", payload);
      alert("Nhập hàng thành công!");
      setImportList([]);
    } catch (err) {
      console.error("Lỗi nhập hàng:", err);
      alert("Có lỗi khi nhập hàng");
    }
  };

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  return (
    <div className="flex flex-col lg:flex-row p-3 sm:p-6 gap-4 sm:gap-6 bg-gray-100 min-h-screen">
      {/* Danh sách sản phẩm */}
      <div className="flex-1 bg-white rounded-xl shadow p-3 sm:p-4">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm trong kho..."
          className="w-full p-2 sm:p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-h-[60vh] overflow-y-auto">
          {currentProducts.map((product) => (
            <div
              key={product._id}
              className="border rounded-lg p-2 sm:p-3 cursor-pointer hover:shadow-md transition flex flex-col"
              onClick={() => addToImportList(product)}
            >
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-24 sm:h-32 object-cover rounded mb-2"
              />
              <h3 className="text-sm sm:text-base font-semibold truncate">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">{product.unit}</p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-4">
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

      {/* Phiếu nhập hàng */}
      <div className="w-full lg:w-96 bg-white rounded-xl shadow p-4 flex flex-col">
        <h2 className="text-lg sm:text-xl font-bold mb-4 text-center lg:text-left">
          Phiếu nhập hàng
        </h2>
        <div className="flex-1 overflow-y-auto max-h-[50vh] sm:max-h-[60vh]">
          {importList.length === 0 && (
            <p className="text-gray-500 text-center sm:text-left">Chưa có sản phẩm</p>
          )}
          {importList.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between mb-3 border-b pb-2"
            >
              <div className="flex flex-col">
                <h3 className="font-semibold text-sm sm:text-base">{item.name}</h3>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    changeQuantity(item._id, Number(e.target.value))
                  }
                  className="w-20 border rounded p-1 mt-1 text-center"
                />
              </div>
              <button
                onClick={() => removeFromList(item._id)}
                className="text-red-500 hover:text-red-700"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t pt-4">
          <p className="font-bold text-base sm:text-lg">
            Tổng số lượng: {totalItems}
          </p>
          <button
            onClick={handleSubmitImport}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg mt-3 transition font-semibold"
            disabled={importList.length === 0}
          >
            Xác nhận nhập hàng
          </button>
        </div>
      </div>
    </div>
  );
}
