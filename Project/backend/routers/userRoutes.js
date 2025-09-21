const express = require('express')
const route = express.Router()
const { createEmployee,loginEmployee, getEmployeeById, syncCustomer  } = require('../controllers/AuthController.controller')



route.post('/register',createEmployee)
route.post('/login',loginEmployee)
route.get("/employees/:id", getEmployeeById);

route.post("/sync", syncCustomer);

module.exports = route