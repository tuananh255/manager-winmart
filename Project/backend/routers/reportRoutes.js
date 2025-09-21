const express = require("express");
const {
//   generateRevenueReport,
//   generateInventoryReport,
//   generateCustomerReport,
  getReports,
} = require("../controllers/reportController.controller");

const router = express.Router();

// 📊 API tạo báo cáo
// router.post("/generate/revenue", generateRevenueReport);
// router.post("/generate/inventory", generateInventoryReport);
// router.post("/generate/customer", generateCustomerReport);

// 📊 API lấy báo cáo
router.get("/", getReports);

module.exports = router;
