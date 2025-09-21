const mongoose = require("mongoose");

/**
 * Customer (Khách hàng)
Lưu thông tin khách hàng: tên, số điện thoại, email, địa chỉ.
Quản lý hạng khách hàng (VIP, thường).
Lưu lịch sử mua hàng để chăm sóc khách hàng.
👉 Ví dụ: Khách Nguyễn Văn A là VIP, có lịch sử mua 10 đơn hàng.
 */

const customerSchema = new mongoose.Schema(
  {
    clerkId: { type: String, unique: true },
    name: { type: String, required: true },
    email: { type: String, unique: true },
    phone: { type: String },
    address: { type: String },
    rank: { type: String, enum: ["Normal", "Silver", "Gold", "VIP"], default: "Normal" }, // hạng khách hàng
    points: { type: Number, default: 0 },
    purchaseHistory: [
      {
        order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
        date: { type: Date },
      },
    ],
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Customer", customerSchema);
