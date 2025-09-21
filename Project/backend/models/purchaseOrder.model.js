const mongoose = require("mongoose");

/**
 * PurchaseOrder (Đơn nhập hàng)
Quản lý các đơn nhập sản phẩm từ nhà cung cấp.
Thông tin: nhà cung cấp, danh sách sản phẩm, số lượng, giá nhập, tổng tiền.
Quản lý trạng thái: pending (chờ), completed (hoàn tất).
Giúp quản lý nhập kho và hạn sử dụng.
👉 Ví dụ: Nhập 200 hộp sữa từ Vinamilk với tổng giá 5 triệu.
 */

const purchaseOrderSchema = new mongoose.Schema(
  {
    supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier", required: true },
    warehouse: { type: mongoose.Schema.Types.ObjectId, ref: "Warehouse", required: true },
    products: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("PurchaseOrder", purchaseOrderSchema);
