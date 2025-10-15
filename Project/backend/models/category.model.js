const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true }, 
    name: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Category", categorySchema);

/**
 * Category (Danh mục sản phẩm)
    Lưu danh sách các loại sản phẩm: Thực phẩm chức năng, Rau củ quả, Sữa, Kem, Nước giải khát...
    Giúp phân loại sản phẩm để dễ quản lý và tìm kiếm.
    👉 Ví dụ: { name: "Rau củ quả" }
 */