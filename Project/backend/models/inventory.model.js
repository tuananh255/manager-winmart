const mongoose = require("mongoose");

/**
  Tồn kho (Inventory)
    Mục đích: Theo dõi số lượng sản phẩm hiện có trong từng kho hoặc chi nhánh.
  Nhiệm vụ chính:
    Quản lý số lượng sản phẩm
    Lưu số lượng sản phẩm hiện có, số lượng tối thiểu để cảnh báo khi gần hết hàng.
    Liên kết với Product để biết sản phẩm là gì và với Warehouse/chi nhánh để biết ở đâu.
    Hỗ trợ bán hàng và phân phối
    Trước khi xác nhận đơn hàng, hệ thống kiểm tra tồn kho để biết sản phẩm còn hay hết.
    Giúp chuyển hàng giữa các kho nếu cần để cân bằng tồn kho.
    Báo cáo và cảnh báo
    Tổng hợp tồn kho toàn hệ thống, theo chi nhánh, theo kho.
    Cảnh báo khi sản phẩm gần hết hàng hoặc dưới mức tối thiểu (minStock).
    Theo dõi lịch sử nhập/xuất (nếu mở rộng)
    Mỗi lần nhập hàng mới hoặc xuất bán sẽ cập nhật bảng Inventory.
    Dễ dàng quản lý lịch sử và báo cáo tồn kho chính xác.
 */
const inventorySchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    warehouse: { type: mongoose.Schema.Types.ObjectId, ref: "Warehouse", required: true },
    quantity: { type: Number, default: 0 }, // số lượng tồn
    minStock: { type: Number, default: 0 }, // số lượng tối thiểu cảnh báo
  },
  { timestamps: true }
);
inventorySchema.index({ product: 1, warehouse: 1 }, { unique: true });
module.exports = mongoose.model("Inventory", inventorySchema);
