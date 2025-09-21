const express = require("express");
const router = express.Router();
const warehouseController = require("../controllers/warehouseController.controller");

// Lấy tất cả kho
router.get("/getall", warehouseController.getAllWarehouses);

// Lấy kho theo ID
router.get("/get/:id", warehouseController.getWarehouseById);

// Tạo kho mới
router.post("/create", warehouseController.createWarehouse);

// Cập nhật kho
router.put("/update/:id", warehouseController.updateWarehouse);

// Xóa kho
router.delete("/delete/:id", warehouseController.deleteWarehouse);

module.exports = router;
