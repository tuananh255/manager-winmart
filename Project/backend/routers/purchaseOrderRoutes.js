// routes/purchaseOrderRoutes.js
const express = require("express");
const router = express.Router();
const purchaseOrderController = require("../controllers/purchaseOrderController");

// CRUD
router.post("/", purchaseOrderController.createOrder);
router.get("/", purchaseOrderController.getOrders);
router.get("/:id", purchaseOrderController.getOrderById);
router.put("/:id", purchaseOrderController.updateOrder);
router.delete("/:id", purchaseOrderController.deleteOrder);

module.exports = router;
