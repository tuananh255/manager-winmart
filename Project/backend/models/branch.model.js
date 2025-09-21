const mongoose = require("mongoose");

/**
 * Branch (Chi nhánh cửa hàng)

Quản lý danh sách chi nhánh Bách Hóa Xanh.

Thông tin: tên, địa chỉ, số điện thoại, doanh thu.

Liên kết với sản phẩm để theo dõi tồn kho từng chi nhánh.
👉 Ví dụ: Chi nhánh Quận 7 doanh thu tháng 9 là 200 triệu.
 */

const branchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String },
    revenue: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Branch", branchSchema);
