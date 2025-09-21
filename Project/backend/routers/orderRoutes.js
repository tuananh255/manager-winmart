const express = require("express");
const {
  createOrder,
  getAllOrders,
  getOrderById,
  cancelOrder,
  statsByPayment,
  updateOrderStatus,
} = require("../controllers/orderController.controller");

const router = express.Router();

// Tạo đơn hàng
router.post("/create", createOrder);

// Lấy tất cả đơn hàng
router.get("/getall", getAllOrders);

// Lấy đơn hàng theo ID
router.get("/:id", getOrderById);

// Hủy đơn hàng
router.put("/:id/cancel", cancelOrder);

router.put("/:id/status", updateOrderStatus);

// Thống kê doanh thu theo phương thức thanh toán
router.get("/stats/payment", statsByPayment);

module.exports = router;
