const mongoose = require("mongoose");

/**
1. Kho hàng (Warehouse)
Mục đích: Quản lý các kho vật lý nơi lưu trữ sản phẩm.
Nhiệm vụ chính:
Xác định vị trí lưu trữ sản phẩm
Ví dụ: Kho Hà Nội, Kho HCM, Kho Đà Nẵng…
Giúp hệ thống biết sản phẩm đang ở đâu để phục vụ phân phối và vận chuyển.
Quản lý thông tin kho
Tên kho, địa chỉ, người quản lý, số điện thoại liên hệ.
Hỗ trợ giao tiếp và quản lý nhân sự kho.
Cơ sở để quản lý tồn kho chi tiết
Warehouse là nơi Inventory sẽ lưu trữ số lượng sản phẩm thực tế.
Cho phép phân biệt tồn kho giữa các kho trong cùng một chi nhánh hoặc giữa các chi nhánh khác nhau.
 */
const warehouseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Tên kho
    location: { type: String }, // Địa chỉ hoặc khu vực
    manager: { type: String }, // Người quản lý kho
    phone: { type: String }, // Liên hệ
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch", required: true }, 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Warehouse", warehouseSchema);
