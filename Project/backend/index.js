const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5000;
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const dbConnect = require("./config/dbConnect");
const userRoutes = require("./routers/userRoutes");
const categoryRoutes = require("./routers/categoryRoutes");
const branchRoutes = require("./routers/branchRoutes");
const supplierRoutes = require("./routers/supplierRoutes");
const employeeRoutes = require("./routers/employeeRoutes");
const warehouseRoutes = require("./routers/warehouseRoutes");
const inventoryRoutes = require("./routers/inventoryRoutes");  
const customerRoutes = require("./routers/customerRoutes");
const productRoutes = require("./routers/productRoutes");
const uploadRoute = require("./routers/uploadRoute");
const orderRoutes = require("./routers/orderRoutes");
const momoRoutes = require("./routers/momoRoutes");
const reportRoutes = require("./routers/reportRoutes");
const purchaseOrderRoutes = require("./routers/purchaseOrderRoutes");
// const dotenv = require('dotenv/config')
// console.log(dotenv.api)


dbConnect()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/warehouses", warehouseRoutes);
app.use("/api/inventories", inventoryRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoute);
app.use("/api/orders", orderRoutes);
app.use("/api/momo", momoRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/purchase-orders", purchaseOrderRoutes);

app.listen(PORT, () => {
  console.log(
    `Server is running at PORT ${PORT}`
  );
});
