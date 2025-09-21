const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController.controller");

// CRUD sản phẩm
router.get("/getall", productController.getAllProducts);
router.get("/get/:id", productController.getProductById);
router.post("/create", productController.createProduct);
router.put("/update/:id", productController.updateProduct);
router.delete("/delete/:id", productController.deleteProduct);

module.exports = router;
