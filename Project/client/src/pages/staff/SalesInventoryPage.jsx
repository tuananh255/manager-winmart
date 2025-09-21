import { useEffect, useState } from "react";
import axios from "axios";
import Meta from "../../components/Meta";

export default function ImportPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // mỗi trang hiển thị 12 sản phẩm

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

  const handlePrev = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <Meta title="Tồn kho của cửa hàng" keywords='Tồn kho của cửa hàng' />
      <div className="max-w-[1400px] mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          className="w-full p-2 sm:p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentProducts?.map((product) => (
            <div
              key={product._id}
              className="border rounded-lg p-3 flex flex-col items-center"
            >
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-28 sm:h-32 object-cover rounded mb-2"
              />
              <h3 className="text-sm sm:text-base font-semibold text-center truncate w-full">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">{product.unit}</p>
              <p className="text-green-600 font-bold mt-1">{product.price.toLocaleString()}₫</p>
              <p className="text-gray-500 mt-1 text-xs sm:text-sm">
                Tồn kho: {product.stock || 0}
              </p>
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
    </div>
  );
}
