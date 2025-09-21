const mongoose = require("mongoose");

/**
 * Product (Sản phẩm)
Lưu thông tin chi tiết sản phẩm: tên, giá bán, giá nhập, khuyến mãi, hạn sử dụng, hình ảnh...
Liên kết với Category để biết sản phẩm thuộc loại nào.
Lưu tồn kho theo từng Branch (Chi nhánh).
👉 Ví dụ: Cà chua thuộc danh mục "Rau củ quả", tồn kho chi nhánh Quận 1: 120kg.
*/

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    price: { type: Number, required: true },       // Giá bán
    costPrice: { type: Number, required: true },   // Giá nhập
    salePrice: { type: Number },                   // Giá khuyến mãi
    unit: { type: String, required: true },        // vd: "Chai 390ml"
    description: { type: String },
    images: [{ type: String }],
    expiryDate: { type: Date },
  },
  { timestamps: true }
);
productSchema.virtual("totalStock", {
  ref: "Inventory",
  localField: "_id",
  foreignField: "product",
  justOne: false,
  options: { lean: true }
});
module.exports =  mongoose.model("Product", productSchema);
