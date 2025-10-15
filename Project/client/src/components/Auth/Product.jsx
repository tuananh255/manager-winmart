import { Link } from "react-router-dom";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useCart } from "../../context/CartContext";
import { useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast"; 
export default function Product({ product }) {
  const { addToCart } = useCart();
  const { isSignedIn } = useUser();
  const discount =
    product.price && product.salePrice
      ? Math.round(((product.price - product.salePrice) / product.price) * 100)
      : null;

  const handleAddToCart = () => {
     if (!isSignedIn) {
      toast.error("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!");
      return;
    }
    addToCart({
      _id: product._id,
      name: product.name,
      image: product.images?.[0],
      price: product.salePrice || product.price,
      quantity: 1,
      unit: product.unit,
    });
  };

  return (
    <div className="relative bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col">
      {/* Ảnh sản phẩm */}
      <Link to={`/san-pham/${product._id}`} className="relative block bg-[#fff5f5]">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-52 object-contain transition-transform duration-500 group-hover:scale-105 p-2"
        />

        {/* Giảm giá */}
        {discount && (
          <span className="absolute top-2 left-2 bg-[#ff1f1f] text-white font-semibold text-[12px] px-2 py-0.5 rounded-sm shadow-md">
            -{discount}%
          </span>
        )}
      </Link>

      {/* Thông tin */}
      <div className="flex flex-col flex-1 px-3 py-2">
        <Link
          to={`/san-pham/${product._id}`}
          className="text-gray-800 font-medium text-sm mb-1 line-clamp-2 hover:text-[#e60000] transition"
        >
          {product.name}
        </Link>

        {/* ⭐ Đánh giá */}
        <div className="flex justify-start items-center gap-1 mb-2">
          <Rating value={product.averageRating || 0} readOnly style={{ maxWidth: 80 }} />
          <span className="text-xs text-gray-500">({product.ratingCount || 0})</span>
        </div>

        {/* Giá */}
        <div className="flex flex-wrap items-baseline gap-2 mb-2">
          <span className="text-[#e60000] font-bold text-base">
            {(product.salePrice || product.price)?.toLocaleString()}₫
          </span>
          {product.salePrice && (
            <span className="text-gray-400 line-through text-xs">
              {product.price?.toLocaleString()}₫
            </span>
          )}
        </div>

        {/* Đơn vị */}
        <p className="text-xs text-gray-500 mb-3">Đơn vị: {product.unit || "Chưa có"}</p>

        {/* Nút thao tác */}
        <div className="mt-auto flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#e60000] text-white py-2 rounded-md text-xs font-semibold hover:bg-[#cc0000] transition shadow-md"
          >
            + Giỏ hàng
          </button>
          <Link
            to={`/san-pham/${product._id}`}
            className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md text-xs font-semibold hover:bg-gray-100 transition text-center"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}
