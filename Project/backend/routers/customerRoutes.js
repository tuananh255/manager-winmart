const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customerController.controller");

// CRUD
router.get("/getall", customerController.getAllCustomers);
router.get("/get/:id", customerController.getCustomerById);
router.post("/create", customerController.createCustomer);
router.put("/update/:id", customerController.updateCustomer);
router.delete("/delete/:id", customerController.deleteCustomer);

module.exports = router;
