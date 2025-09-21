const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventoryController.controller");

// Lấy tất cả tồn kho
router.get("/getall", inventoryController.getAllInventories);

// Lấy tồn kho theo ID
router.get("/get/:id", inventoryController.getInventoryById);

// Tạo tồn kho mới
router.post("/create", inventoryController.createInventory);

// Cập nhật tồn kho
router.put("/update/:id", inventoryController.updateInventory);

// Xóa tồn kho
router.delete("/delete/:id", inventoryController.deleteInventory);

module.exports = router;
