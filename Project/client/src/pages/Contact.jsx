import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-red-50">
      {/* Banner */}
      <div className="bg-red-600 py-10 text-center text-white">
        <h1 className="text-4xl font-bold">Liên hệ WinMart</h1>
        <p className="mt-2 text-yellow-300">
          Kết nối với chúng tôi để được hỗ trợ nhanh chóng
        </p>
      </div>

      {/* Nội dung */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 py-12">
        
        {/* Form liên hệ */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Gửi tin nhắn</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Họ và tên</label>
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Nhập họ tên"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Nhập email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Nội dung</label>
              <textarea
                rows="4"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Viết lời nhắn..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 text-white font-bold py-2 rounded-lg hover:bg-red-700 transition duration-300"
            >
              Gửi liên hệ
            </button>
          </form>
        </div>

        {/* Thông tin liên hệ */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Thông tin liên hệ
            </h2>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Địa chỉ:</span> 123 Trần Duy Hưng, Quận Cầu Giấy, Hà Nội
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Hotline:</span> 1900 1900
            </p>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Email:</span> support@winmart.vn
            </p>
          </div>

          {/* Google Maps */}
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.0091861489!2d105.80067431531472!3d21.030653793013895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab73489c21ad%3A0xc0984aa9a7f0d2!2sVinMart!5e0!3m2!1svi!2s!4v1618301243942!5m2!1svi!2s"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
