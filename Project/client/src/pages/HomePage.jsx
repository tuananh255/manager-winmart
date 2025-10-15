import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import { Zap, Truck, ShieldCheck, Gift, ShoppingBag } from "lucide-react";

import Slide from "../components/Slide";
import Product from "../components/Auth/Product";
import CategorySection from "../components/Auth/CategorySection";
import CustomerLogoSlider from "../components/CustomerLogoSlider";
import { TrangChuImages2 } from "../data";

import "swiper/css";
import "swiper/css/pagination";

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/getall");
        setProducts(res.data);
      } catch (err) {
        console.error("Lỗi khi tải sản phẩm:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#fff] font-sans overflow-hidden">
      {/* 🔻 Banner chính */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto px-4 py-4"
      >
        <Slide />
      </motion.div>

      {/* 🌟 Slogan */}
      <div className="bg-[#fff3f3] py-6 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#d32f2f] uppercase">
          WinMart+ – Tiện lợi mỗi ngày 💖
        </h1>
        <p className="text-gray-700 mt-2 text-lg">
          Mua sắm an tâm – Giá tốt – Giao hàng siêu tốc
        </p>
      </div>

      {/* 🔹 Danh mục sản phẩm */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 py-8"
      >
        <h2 className="text-3xl font-bold text-center text-[#d32f2f] mb-10 uppercase tracking-wide">
          Danh mục nổi bật
        </h2>
        <CategorySection />
      </motion.div>

      {/* ⚡ FLASH SALE */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 py-12 bg-gradient-to-r from-[#d32f2f] to-[#ff5252] rounded-3xl text-white shadow-xl relative overflow-hidden"
      >
        <motion.div
          className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffeb3b] opacity-20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"
          animate={{ scale: [1.2, 0.8, 1.2] }}
          transition={{ repeat: Infinity, duration: 5 }}
        />

        <div className="relative z-10 text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap size={30} className="text-yellow-400 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Deal chớp nhoáng hôm nay ⚡
            </h2>
          </div>
          <p className="text-white/80 text-sm md:text-base">
            Mua nhanh kẻo lỡ — Giá sốc mỗi ngày tại <b>WinMart+</b>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {products.slice(0, 6).map((product, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                y: -5,
                scale: 1.05,
                boxShadow: "0px 10px 20px rgba(255,255,255,0.25)",
              }}
              transition={{ type: "spring", stiffness: 200 }}
              className="rounded-2xl overflow-hidden bg-white text-black shadow-md"
            >
              <Product product={product} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 💝 Ưu đãi dành riêng cho bạn */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 py-14"
      >
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-[#d32f2f] mb-10 relative inline-block">
          Ưu đãi dành riêng cho bạn
          <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-20 h-1 bg-[#ffeb3b] rounded-full"></span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {products.slice(6, 12).map((product, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
              }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl overflow-hidden border border-gray-100"
            >
              <Product product={product} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 🛍 Lợi ích mua sắm tại WinMart+ */}
      <section className="bg-[#fff8e1] py-14 mt-10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8 text-center">
          {[
            {
              icon: <Truck size={40} className="mx-auto text-[#d32f2f]" />,
              title: "Giao hàng nhanh chóng",
              desc: "Miễn phí giao hàng cho đơn từ 300.000đ",
            },
            {
              icon: <ShieldCheck size={40} className="mx-auto text-[#d32f2f]" />,
              title: "An toàn & chất lượng",
              desc: "Sản phẩm được kiểm định nghiêm ngặt",
            },
            {
              icon: <Gift size={40} className="mx-auto text-[#d32f2f]" />,
              title: "Khuyến mãi hấp dẫn",
              desc: "Giảm giá mỗi ngày – Ưu đãi cho thành viên",
            },
            {
              icon: <ShoppingBag size={40} className="mx-auto text-[#d32f2f]" />,
              title: "Mua sắm dễ dàng",
              desc: "Đặt hàng nhanh chỉ trong vài bước",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg"
            >
              {item.icon}
              <h3 className="text-lg font-semibold text-[#d32f2f] mt-4">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🖼 Banner quảng cáo */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto px-4 py-10"
      >
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
          slidesPerView={1}
          spaceBetween={20}
        >
          {TrangChuImages2.map((img, idx) => (
            <SwiperSlide key={idx}>
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src={img}
                alt={`Promo ${idx + 1}`}
                className="w-full h-[240px] md:h-[320px] object-cover rounded-3xl shadow-lg"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.section>

      {/* 🌟 Thương hiệu đối tác */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 py-10"
      >
        <CustomerLogoSlider />
      </motion.div>

      {/* 📰 Tin tức WinMart+ */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold text-[#d32f2f] mb-10">
            Tin tức & Ưu đãi mới nhất
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://s3-hcmc02.higiocloud.vn/images/2025/09/867x400-20250925122319.png",
                title: "Tuần lễ Siêu khuyến mãi – Giảm đến 50%",
                desc: "Săn deal cực hời cho các sản phẩm thiết yếu mỗi ngày tại WinMart+.",
              },
              {
                img: "https://s3-hcmc02.higiocloud.vn/images/2025/10/homepage_867x400-20251008021420.jpg",
                title: "Tết WinMart – Ưu đãi tràn ngập",
                desc: "Chào xuân rộn ràng cùng hàng ngàn ưu đãi cho mọi nhà.",
              },
              {
                img: "https://s3-hcmc02.higiocloud.vn/images/2025/09/614x397-20250925122745.png",
                title: "Tặng quà cho khách hàng thân thiết",
                desc: "Thành viên WinMart+ nhận quà hấp dẫn mỗi tháng.",
              },
            ].map((news, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden"
              >
                <img
                  src={news.img}
                  alt={news.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#d32f2f] mb-2">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{news.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
