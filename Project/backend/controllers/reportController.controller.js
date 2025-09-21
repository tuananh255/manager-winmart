const Report = require("../models/report.model");
const Order = require("../models/order.model");
const Product = require("../models/product.model");
const Customer = require("../models/customer.model");

// --- Generate doanh thu ---
const generateRevenueReport = async ({ month, year, branchId }) => {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0, 23, 59, 59);

  const match = { createdAt: { $gte: start, $lte: end }, status: "paid" };
  if (branchId) match.branch = branchId;

  const result = await Order.aggregate([
    { $match: match },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } },
  ]);

  const value = result[0]?.total || 0;

  return Report.create({
    branch: branchId || null,
    reportType: "revenue",
    period: `${month}/${year}`,
    data: { value },
  });
};

// --- Generate tồn kho ---
const generateInventoryReport = async ({ branchId }) => {
  const products = await Product.find(branchId ? { branch: branchId } : {});
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);

  return Report.create({
    branch: branchId || null,
    reportType: "inventory",
    period: new Date().toISOString().slice(0, 10),
    data: { value: totalStock },
  });
};

// --- Generate khách hàng ---
const generateCustomerReport = async ({ month, year }) => {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0, 23, 59, 59);

  const newCustomers = await Customer.countDocuments({
    createdAt: { $gte: start, $lte: end },
  });

  return Report.create({
    reportType: "customer",
    period: `${month}/${year}`,
    data: { value: newCustomers },
  });
};

// --- GET báo cáo (tự động tạo nếu chưa có) ---
const getReports = async (req, res) => {
  try {
    const { reportType, branch } = req.query;
    const filter = {};
    if (reportType) filter.reportType = reportType;
    if (branch) filter.branch = branch;

    let reports = await Report.find(filter).populate("branch").sort({ createdAt: -1 });

    // Nếu chưa có dữ liệu thì tạo mới cho tháng hiện tại
    if (reports.length === 0 && reportType) {
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();

      if (reportType === "revenue") {
        await generateRevenueReport({ month, year, branchId: branch });
      } else if (reportType === "inventory") {
        await generateInventoryReport({ branchId: branch });
      } else if (reportType === "customer") {
        await generateCustomerReport({ month, year });
      }

      reports = await Report.find(filter).populate("branch").sort({ createdAt: -1 });
    }

    res.json(reports);
  } catch (err) {
    console.error("❌ Lỗi lấy báo cáo:", err);
    res.status(500).json({ message: "Lỗi lấy báo cáo", error: err.message });
  }
};

module.exports = {
  getReports,
};
