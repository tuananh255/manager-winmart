const mongoose = require("mongoose");

/**
 * Report (Thống kê/Báo cáo)
Lưu dữ liệu thống kê tự động: doanh thu, tồn kho, khách hàng...
Có thể theo ngày, tháng, quý, năm.
Giúp admin xem báo cáo chi nhánh hoặc toàn hệ thống.
👉 Ví dụ: Báo cáo doanh thu tháng 9/2025 chi nhánh Quận 1 = 150 triệu.
 */

const reportSchema = new mongoose.Schema(
  {
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
    reportType: { type: String, enum: ["revenue", "inventory", "customer"] },
    period: { type: String }, 
    data: { type: mongoose.Schema.Types.Mixed }, 
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Report", reportSchema);
