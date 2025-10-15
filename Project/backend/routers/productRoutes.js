const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController.controller");

// CRUD sản phẩm
router.post("/review/:id", productController.addReview);
router.get("/getall", productController.getAllProducts);
router.get("/get/:id", productController.getProductById);
router.get("/category/:categoryId", productController.getProductsByCategory);
router.get("/category/slug/:slug", productController.getProductsByCategorySlug);
router.post("/create", productController.createProduct);
router.put("/update/:id", productController.updateProduct);
router.delete("/delete/:id", productController.deleteProduct);

module.exports = router;
