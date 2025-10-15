import React, { useState, useEffect } from "react";
import { Star, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Meta from "../../components/Meta";

const promotions = [
  {
    id: 1,
    name: "Tivi Samsung 55 inch 4K UHD",
    priceOriginal: 15000000,
    priceSale: 11500000,
    discount: 23,
    img: "https://cdn.tgdd.vn/Products/Images/1942/250000/samsung-55-uhd.jpg",
    rating: 4.5,
    sold: 230,
    category: "Tivi",
    brand: "Samsung",
  },
  {
    id: 2,
    name: "Tủ lạnh Panasonic Inverter 300L",
    priceOriginal: 12000000,
    priceSale: 9800000,
    discount: 18,
    img: "https://cdn.tgdd.vn/Products/Images/1943/267719/samsung-rt22m4032dx-sv-1-600x600.jpg",
    rating: 4.2,
    sold: 120,
    category: "Tủ lạnh",
    brand: "Panasonic",
  },
  {
    id: 3,
    name: "Máy giặt LG Inverter 10Kg",
    priceOriginal: 9000000,
    priceSale: 7400000,
    discount: 17,
    img: "https://cdn.tgdd.vn/Products/Images/1944/327651/may-giat-lg.jpg",
    rating: 4.8,
    sold: 300,
    category: "Máy giặt",
    brand: "LG",
  },
];

export default function PromotionPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [timeLeft, setTimeLeft] = useState(7200);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const filteredProducts = promotions.filter((p) => {
    return (
      (selectedCategory === "all" || p.category === selectedCategory) &&
      (selectedBrand === "all" || p.brand === selectedBrand)
    );
  });

  return (
    <div className="w-full bg-[#f7fbff] min-h-screen">
      <Meta title="Chương trình khuyến mãi" description="Khuyến mãi hấp dẫn tại Điện Máy Xanh" />

      {/* Banner */}
      <div className="relative h-72 mb-12">
        <img
          src="https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/3d/5e/3d5eb078abb84b6cb1cba8cf43a61e9c.png"
          alt="Khuyến mãi"
          className="w-full h-full object-cover rounded-b-3xl shadow-md"
        />
        <div className="absolute inset-0 bg-black/20 rounded-b-3xl"></div>
      </div>

      {/* Countdown */}
      <div className="max-w-7xl mx-auto px-4 mb-10 flex flex-col items-center">
        <div className="flex items-center gap-3 bg-[#ffd400] text-[#0071c2] px-8 py-4 rounded-full shadow-lg font-semibold text-lg">
          <Clock size={22} />
          <span>Deal chớp nhoáng còn:</span>
          <b className="text-2xl font-bold">{formatTime(timeLeft)}</b>
        </div>
      </div>

      {/* Bộ lọc */}
      <div className="max-w-7xl mx-auto px-4 mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2 flex-wrap">
          {["all", "Tivi", "Tủ lạnh", "Máy giặt"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-[#0071c2] text-white shadow-md scale-105"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {cat === "all" ? "Tất cả" : cat}
            </button>
          ))}
        </div>

        <select
          className="border border-gray-300 rounded-full px-5 py-2 text-sm shadow-sm focus:ring-2 focus:ring-[#0071c2] outline-none"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="all">Thương hiệu</option>
          <option value="Samsung">Samsung</option>
          <option value="LG">LG</option>
          <option value="Panasonic">Panasonic</option>
        </select>
      </div>

      {/* Danh sách sản phẩm */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative bg-white rounded-xl border border-gray-200 hover:shadow-xl transition transform hover:-translate-y-1 overflow-hidden group"
          >
            {/* Badge giảm giá */}
            <div className="absolute top-3 left-3 bg-[#ffd400] text-[#0071c2] text-xs px-3 py-1 rounded-full font-bold shadow">
              -{p.discount}%
            </div>

            {/* Ảnh */}
            <div className="overflow-hidden bg-white flex items-center justify-center h-52">
              <img
                src={p.img}
                alt={p.name}
                className="h-full object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Nội dung */}
            <div className="p-4 flex flex-col gap-2">
              <h3 className="font-semibold text-gray-800 line-clamp-2 min-h-[40px] group-hover:text-[#0071c2] transition">
                {p.name}
              </h3>
              <div className="flex items-center gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill={index < Math.round(p.rating) ? "gold" : "none"}
                    stroke="gold"
                  />
                ))}
                <span className="text-xs text-gray-500 ml-1">
                  ({p.sold} đã bán)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-600 font-bold text-lg">
                  {p.priceSale.toLocaleString()}₫
                </span>
                <span className="text-gray-400 line-through text-sm">
                  {p.priceOriginal.toLocaleString()}₫
                </span>
              </div>
              <button className="mt-2 py-2.5 px-4 bg-[#0071c2] hover:bg-[#005fa3] text-white font-semibold rounded-lg shadow transition">
                Mua ngay
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA cuối */}
      <div className="mt-16 text-center pb-10">
        <button className="px-10 py-3 bg-[#ffd400] text-[#0071c2] font-bold rounded-full shadow-md hover:scale-105 transition-transform">
          Xem thêm khuyến mãi hấp dẫn
        </button>
      </div>
    </div>
  );
}
