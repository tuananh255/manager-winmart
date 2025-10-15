import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Meta from "../../components/Meta";
import BreadCrumbs from "../../components/Auth/BreadCrumbs";
import Product from "../../components/Auth/Product";
import ReviewForm from "../../components/Auth/ReviewForm";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useCart } from "../../context/CartContext";
import { useUser } from "@clerk/clerk-react"; 
import { toast } from "react-hot-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const { isSignedIn } = useUser();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImg, setSelectedImg] = useState("");
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  // 🧩 Lấy sản phẩm
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/get/${id}`
        );
        setProduct(res.data);
        setSelectedImg(res.data.images?.[0]);
        setReviews(res.data.reviews || []);

        if (res.data.category?._id) {
          const relatedRes = await axios.get(
            `http://localhost:5000/api/products/category/${res.data.category._id}?exclude=${res.data._id}`
          );
          setRelatedProducts(relatedRes.data);
        } else setRelatedProducts([]);
      } catch (err) {
        console.error("Lỗi khi lấy sản phẩm:", err);
      }
    };
    fetchProduct();
  }, [id]);

  const addReview = (newReview) => setReviews((prev) => [newReview, ...prev]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!isSignedIn) {
      toast.error("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!");
      return;
    }
    const qty = parseInt(quantity, 10);
    if (isNaN(qty) || qty < 1) {
      toast.error("Số lượng không hợp lệ!");
      return;
    }

    addToCart(
      {
        _id: product._id,
        name: product.name,
        price: product.salePrice || product.price,
        image: product.images?.[0],
        stock: product.stock,
      },
      qty
    );
  };

  if (!product)
    return (
      <div className="py-20 text-center text-gray-500">
        Đang tải thông tin sản phẩm...
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 bg-[#fafafa]">
      <Meta title={`Chi tiết sản phẩm ${product.name}`} />
      <BreadCrumbs product={product.name} />

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 bg-white rounded-2xl shadow-md p-6">
        {/* LEFT */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="w-full h-[480px] mb-5 border rounded-2xl overflow-hidden bg-white flex justify-center items-center">
            <img
              src={selectedImg}
              alt={product.name}
              className="object-contain w-full h-full transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Gallery ảnh */}
          <div className="flex gap-3 mb-6 justify-center">
            {product.images?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Gallery ${idx}`}
                onClick={() => setSelectedImg(img)}
                className={`w-20 h-20 object-contain border rounded-lg cursor-pointer transition hover:border-[#D32F2F] ${
                  selectedImg === img ? "border-2 border-[#D32F2F]" : ""
                }`}
              />
            ))}
          </div>

          {/* Mô tả */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg text-gray-800 mb-2 border-b pb-2">
              Mô tả sản phẩm
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description || "Chưa có mô tả cho sản phẩm này."}
            </p>
          </div>

          {/* Form đánh giá */}
          <ReviewForm productId={product._id} onSubmit={addReview} />

          {/* Danh sách đánh giá */}
          <div className="mt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3 border-b pb-2">
              Đánh giá từ khách hàng
            </h3>
            <div className="space-y-4">
              {reviews.length > 0 ? (
                reviews.map((r, idx) => (
                  <div
                    key={idx}
                    className="p-4 border rounded-xl bg-[#fff9f9] hover:shadow-sm transition"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-semibold text-gray-800">
                        {r.customer || "Ẩn danh"}
                      </p>
                      <Rating
                        value={r.rating || 5}
                        readOnly
                        style={{ maxWidth: 100 }}
                      />
                    </div>
                    <p className="text-gray-600 text-sm">
                      {r.comment || "Không có nhận xét."}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">
                  Chưa có đánh giá nào cho sản phẩm này.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-4 flex flex-col p-6 bg-[#fff7f7] rounded-2xl border border-[#f3dada]">
          <p className="text-sm text-gray-500 mb-1">
            {product.category?.name || "Danh mục khác"}
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {product.name}
          </h2>

          {/* Giá */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[#D32F2F] text-3xl font-bold">
              {(product.salePrice || product.price)?.toLocaleString()} đ
            </span>
            {product.salePrice && (
              <span className="line-through text-gray-400 text-lg">
                {product.price?.toLocaleString()} đ
              </span>
            )}
          </div>

          {/* Khuyến mãi */}
          <div className="bg-[#ffeaea] border border-[#ffcccc] rounded-lg p-3 mb-4">
            <p className="text-[#b71c1c] font-medium text-sm">
              🎁 Khuyến mãi: Giảm thêm 10% khi mua từ 2 sản phẩm
            </p>
          </div>

          {/* Thông tin tồn kho */}
          <div className="text-gray-700 space-y-2 mb-4 text-sm">
            <p>
              <span className="font-medium">Mã sản phẩm:</span>{" "}
              {product._id.slice(-6).toUpperCase()}
            </p>
            <div>
              <p className="font-medium">Tình trạng:</p>
              {Array.isArray(product.stock) && product.stock.length > 0 ? (
                <ul className="mt-1 space-y-1">
                  {product.stock.map((s, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>🏬 {s.warehouse}</span>
                      <span
                        className={`font-semibold ${
                          s.quantity > 0 ? "text-green-600" : "text-red-500"
                        }`}
                      >
                        {s.quantity > 0
                          ? `${s.quantity} sản phẩm`
                          : "Hết hàng"}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">Chưa có thông tin tồn kho.</p>
              )}
            </div>
          </div>

          {/* Số lượng */}
          <div className="flex items-center gap-3 mb-6">
            <p className="font-medium text-gray-700">Số lượng:</p>
            <input
              type="number"
              value={quantity}
              min={1}
              max={product.stock}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border rounded-md p-1 text-center focus:border-[#D32F2F] focus:outline-none"
            />
          </div>

          {/* Nút hành động */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              className="w-full bg-[#D32F2F] text-white py-3 rounded-lg font-semibold hover:bg-[#b71c1c] transition transform hover:scale-[1.02]"
            >
              🛒 Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>

      {/* Gợi ý sản phẩm */}
      {relatedProducts.length > 0 && (
        <section className="mt-10">
          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
            Sản phẩm tương tự
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {relatedProducts.map((p, idx) => (
              <Product key={idx} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
