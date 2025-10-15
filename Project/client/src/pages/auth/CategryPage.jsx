import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Meta from "../../components/Meta";
import BreadCrumbs from "../../components/Auth/BreadCrumbs";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { motion } from "framer-motion";
import Product from "../../components/Auth/Product";

export default function CategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState("popular");

  const [selectedCategory, setSelectedCategory] = useState(slug || "tat-ca");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);

  // 🟥 Lấy danh mục
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/categories/getall")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Lỗi tải danh mục:", err));
  }, []);

  // 🟥 Lấy sản phẩm
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let res;
        if (slug === "tat-ca") {
          res = await axios.get("http://localhost:5000/api/products/getall");
        } else {
          res = await axios.get(
            `http://localhost:5000/api/products/category/slug/${slug}`
          );
        }
        setProducts(res.data);
        setSelectedCategory(slug || "tat-ca");
      } catch (err) {
        console.error("Lỗi khi tải sản phẩm:", err);
        setProducts([]);
      }
    };
    fetchProducts();
  }, [slug]);

  // 🟥 Lọc sản phẩm
  const filterByPrice = (priceRange, price) => {
    switch (priceRange) {
      case "under50":
        return price < 50000;
      case "100-300":
        return price >= 100000 && price <= 300000;
      case "500-1m":
        return price >= 500000 && price <= 1000000;
      case "over1m":
        return price > 1000000;
      default:
        return true;
    }
  };

  const filteredProducts = products.filter((p) => {
    const price = p.salePrice || p.price;
    const avgRating = p.averageRating || 0;
    const matchPrice = filterByPrice(selectedPrice, price);
    const matchRating = selectedRating === 0 || avgRating >= selectedRating;
    return matchPrice && matchRating;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-asc")
      return (a.salePrice || a.price) - (b.salePrice || b.price);
    if (sort === "price-desc")
      return (b.salePrice || b.price) - (a.salePrice || a.price);
    return 0;
  });

  const categoryTitle =
    slug === "tat-ca"
      ? "Tất cả sản phẩm"
      : `Danh mục: ${slug.replace(/-/g, " ")}`;

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug);
    navigate(`/danh-muc/${categorySlug}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Meta title={categoryTitle} description="Danh mục sản phẩm" />
      <BreadCrumbs product={slug} />

      <h2 className="text-3xl font-bold mb-8 text-red-600 tracking-wide capitalize flex items-center gap-2">
        🛍️ {categoryTitle}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
        {/* SIDEBAR */}
        <aside className="lg:col-span-3 p-6 bg-white rounded-xl shadow-md h-fit border border-gray-200">
          <h3 className="text-xl font-semibold text-red-600 mb-4">
            Bộ lọc sản phẩm
          </h3>

          {/* DANH MỤC */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-2 uppercase text-sm">
              Danh mục
            </h4>
            <div className="space-y-2 text-sm text-gray-700 max-h-64 overflow-y-auto">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === "tat-ca"}
                  onChange={() => handleCategoryChange("tat-ca")}
                  className="accent-red-500"
                />
                <span className="hover:text-red-600">Tất cả sản phẩm</span>
              </label>
              {categories.map((c) => (
                <label
                  key={c._id}
                  className="flex items-center gap-2 cursor-pointer hover:text-red-600 transition"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === c.slug}
                    onChange={() => handleCategoryChange(c.slug)}
                    className="accent-red-500"
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>

          {/* GIÁ */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-700 mb-2 uppercase text-sm">
              Khoảng giá
            </h4>
            <div className="space-y-2 text-sm text-gray-700">
              {[
                { label: "Dưới 50.000đ", value: "under50" },
                { label: "100.000đ - 300.000đ", value: "100-300" },
                { label: "500.000đ - 1.000.000đ", value: "500-1m" },
                { label: "Trên 1.000.000đ", value: "over1m" },
              ].map((p) => (
                <label
                  key={p.value}
                  className="flex items-center gap-2 cursor-pointer hover:text-red-600"
                >
                  <input
                    type="radio"
                    name="price"
                    checked={selectedPrice === p.value}
                    onChange={() => setSelectedPrice(p.value)}
                    className="accent-red-500"
                  />
                  {p.label}
                </label>
              ))}
              {selectedPrice && (
                <button
                  onClick={() => setSelectedPrice("")}
                  className="text-xs text-red-500 underline mt-1"
                >
                  Xóa lọc giá
                </button>
              )}
            </div>
          </div>

          {/* ĐÁNH GIÁ */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-2 uppercase text-sm">
              Đánh giá
            </h4>
            <div className="space-y-2">
              {[5, 4, 3].map((stars) => (
                <label
                  key={stars}
                  className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-red-600"
                >
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === stars}
                    onChange={() => setSelectedRating(stars)}
                    className="accent-red-500"
                  />
                  <Rating
                    value={stars}
                    readOnly
                    style={{ maxWidth: 100 }}
                  />{" "}
                  trở lên
                </label>
              ))}
              {selectedRating > 0 && (
                <button
                  onClick={() => setSelectedRating(0)}
                  className="text-xs text-red-500 underline mt-1"
                >
                  Xóa lọc đánh giá
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="lg:col-span-7">
          <div className="flex justify-between items-center mb-6 border-b pb-3">
            <p className="text-gray-600">
              <strong className="text-red-600">{filteredProducts.length}</strong>{" "}
              sản phẩm được tìm thấy
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-red-500"
            >
              <option value="popular">Phổ biến</option>
              <option value="price-asc">Giá: Thấp → Cao</option>
              <option value="price-desc">Giá: Cao → Thấp</option>
            </select>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="text-gray-500 italic text-center mt-10">
              Không có sản phẩm nào phù hợp với bộ lọc này 😔
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
              {sortedProducts.map((p, index) => (
                <motion.div
                  key={p._id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Product product={p} />
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
