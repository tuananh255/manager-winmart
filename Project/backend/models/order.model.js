const mongoose = require("mongoose");
/**
 * Order (Đơn hàng bán)
Quản lý đơn hàng khi khách mua tại cửa hàng hoặc online.
Thông tin: khách hàng, chi nhánh, sản phẩm, số lượng, tổng tiền, phương thức thanh toán.
Trạng thái: pending, paid, canceled.
Dùng để tính doanh thu, giỏ hàng, thanh toán.
👉 Ví dụ: Khách A mua 2kg cam tại chi nhánh Quận 5, thanh toán tiền mặt.
 */

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
    products: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["cash", "card", "momo"], default: "cash" },
    status: { type: String, enum: ["pending", "paid", "canceled"], default: "pending" },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Order", orderSchema);
