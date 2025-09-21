const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController.controller");

// Tạo nhà cung cấp mới
router.post("/create", supplierController.createSupplier);

// Lấy tất cả nhà cung cấp
router.get("/getall", supplierController.getAllSuppliers);

// Lấy nhà cung cấp theo ID
router.get("/get/:id", supplierController.getSupplierById);

// Cập nhật nhà cung cấp
router.put("/update/:id", supplierController.updateSupplier);

// Xóa nhà cung cấp
router.delete("/delete/:id", supplierController.deleteSupplier);

module.exports = router;
