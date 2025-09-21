import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";

const customers = [
  { id: 1, logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { id: 2, logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { id: 3, logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { id: 4, logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { id: 5, logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { id: 6, logo: "https://upload.wikimedia.org/wikipedia/commons/0/02/Samsung_wordmark.svg" },
];

export default function CustomerLogoSlider() {
  return (
    <div className="bg-gray-50 py-10 my-10 ">
        <div className="container mx-auto border-t-2 border-b-2 py-10 border-red-600">
            <h2 className="text-4xl font-bold text-center flex items-center justify-center gap-2 mb-20">
                <span className="inline-block w-20 h-10 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-6 border-l-red-600"></span>
                Khách hàng của chúng tôi
            </h2>
            <div className="relative max-w-6xl mx-auto">
                <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={20}
                slidesPerView={4}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                loop={true}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                breakpoints={{
                    320: { slidesPerView: 2, spaceBetween: 10 },
                    640: { slidesPerView: 3, spaceBetween: 15 },
                    1024: { slidesPerView: 5, spaceBetween: 20 },
                }}
                >
                {customers.map((c) => (
                    <SwiperSlide key={c.id}>
                    <div className="flex justify-center items-center h-14 cursor-pointer">
                        <img
                        src={c.logo}
                        alt={`logo-${c.id}`}
                        className="max-h-10 object-contain grayscale hover:grayscale-0 transition"
                        />
                    </div>
                    </SwiperSlide>
                ))}
                </Swiper>

                {/* Custom nút Prev/Next */}
                <button className="custom-prev absolute left-0 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-md z-10">
                ❮
                </button>
                <button className="custom-next absolute right-0 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white p-3 rounded-full shadow-md z-10">
                ❯
                </button>
            </div>
        </div>
    </div>
  );
}
