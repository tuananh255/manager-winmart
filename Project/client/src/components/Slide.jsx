import React, { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    image: "https://thiensafoods.com/thumbs/847x476x1/upload/photo/paner-trang-chu-43230.jpg",
    title: "Khuyến mãi cực sốc",
    text: "Giảm giá lên tới 50%",
  },
  {
    id: 2,
    image: "https://thiensafoods.com/thumbs/847x476x1/upload/photo/su-menh-thien-sa-1776.jpg",
    title: "Thực phẩm tươi",
    text: "Tươi ngon mỗi ngày",
  },
  {
    id: 3,
    image: "https://thiensafoods.com/thumbs/847x476x1/upload/photo/thien-sa-food-7180.png",
    title: "Mua sắm tiện lợi",
    text: "Nhanh chóng - dễ dàng",
  },
];

const rightBanners = [
  {
    id: 1,
    image: "https://img.youtube.com/vi/PxOhUuep3SQ/0.jpg",
    alt: "Banner nhỏ 1",
  },
  {
    id: 2,
    image: "https://img.youtube.com/vi/FL69IuExzg8/0.jpg",
    alt: "Banner nhỏ 2",
  },
];

export default function HomeBanner() {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="">
        <div className="grid grid-cols-12 gap-4 w-full max-w-6xl mx-auto mt-3">
        {/* Slider 6 cột */}
        <div className="col-span-8 relative h-[400px] overflow-hidden rounded-xl shadow-md">
            {slides.map((slide, index) => (
            <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === current ? "opacity-100" : "opacity-0"
                }`}
            >
                <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-4">
                <h2 className="text-3xl font-bold">{slide.title}</h2>
                <p className="mt-2 text-lg">{slide.text}</p>
                </div>
            </div>
            ))}

            {/* Nút điều hướng */}
            <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 text-red-600 rounded-full p-2 hover:bg-white transition"
            >
            ❮
            </button>
            <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 text-red-600 rounded-full p-2 hover:bg-white transition"
            >
            ❯
            </button>

            {/* Chấm tròn */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {slides.map((_, index) => (
                <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full ${
                    index === current ? "bg-yellow-400" : "bg-white/70"
                }`}
                />
            ))}
            </div>
        </div>

        {/* Banner bên phải 4 cột */}
        <div className="col-span-4 flex flex-col gap-4">
            {rightBanners.map((banner) => (
            <div
                key={banner.id}
                className="h-[190px] rounded-xl overflow-hidden shadow-md"
            >
                <img
                src={banner.image}
                alt={banner.alt}
                className="w-full h-full object-cover"
                />
            </div>
            ))}
        </div>
        </div>
    </div>
  );
}
