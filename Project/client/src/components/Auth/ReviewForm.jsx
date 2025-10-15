import React, { useState } from "react";
import axios from "axios";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import toast from "react-hot-toast";

export default function ReviewForm({ productId, onSubmit }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || rating === 0 || !comment.trim()) {
      toast.error("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await axios.post(
        `http://localhost:5000/api/products/review/${productId}`,
        { name, rating, comment }
      );

      if (onSubmit) onSubmit(res.data.reviews?.[0] || res.data.review);
      toast.success(res.data.message || "Đánh giá thành công!");

      setName("");
      setRating(0);
      setComment("");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Gửi đánh giá thất bại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 p-8 border rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 max-w-2xl w-full mx-auto"
    >
      <h3 className="text-2xl font-bold text-[#D32F2F] text-center uppercase tracking-wide">
        Đánh giá sản phẩm
      </h3>

      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 text-gray-700 text-base focus:outline-none focus:border-[#D32F2F] transition-all duration-200"
      />

      <div className="flex items-center justify-between">
        <span className="text-gray-700 font-medium text-base">
          Chọn mức đánh giá:
        </span>
        <Rating style={{ maxWidth: 180 }} value={rating} onChange={setRating} />
      </div>

      <textarea
        placeholder="Viết cảm nhận của bạn..."
        rows={5}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-3 text-gray-700 text-base focus:outline-none focus:border-[#D32F2F] transition-all duration-200 resize-none"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${
          isSubmitting
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-[#D32F2F] hover:bg-[#b71c1c]"
        } text-white py-3 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-[1.02]`}
      >
        {isSubmitting ? "Đang gửi..." : "Gửi đánh giá"}
      </button>

      <p className="text-sm text-gray-500 text-center mt-2">
        Cảm ơn bạn đã chia sẻ cảm nhận của mình ❤️
      </p>
    </form>
  );
}
