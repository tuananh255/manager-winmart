const mongoose = require("mongoose");

/**
 * Supplier (Nhà cung cấp)

Lưu thông tin nhà cung cấp sản phẩm.

Thông tin: tên, người liên hệ, số điện thoại, email, địa chỉ.

Liên kết với PurchaseOrder để biết nhập hàng từ đâu.
👉 Ví dụ: Công ty Vinamilk cung cấp sữa tươi, liên hệ: 0909xxx.
 */

const supplierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    contactPerson: { type: String },
    phone: { type: String },
    email: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Supplier", supplierSchema);
