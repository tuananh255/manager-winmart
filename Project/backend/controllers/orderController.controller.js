const mongoose = require("mongoose");
const Order = require("../models/order.model");
const Customer = require("../models/customer.model");
const Product = require("../models/product.model");
const Inventory = require("../models/inventory.model");
const Branch = require("../models/branch.model");
const Warehouse = require("../models/warehouse.model");

// 🛒 Tạo đơn hàng mới
const createOrder = async (req, res) => {
  try {
    const { customer, branch, products, totalAmount, paymentMethod } = req.body;

    if (!customer?.email) {
      return res.status(400).json({ message: "Email khách hàng là bắt buộc" });
    }

    const validPayments = ["cash", "card", "momo"];
    if (!paymentMethod || !validPayments.includes(paymentMethod)) {
      return res.status(400).json({ message: "Phương thức thanh toán không hợp lệ" });
    }

    // 1️⃣ Tìm hoặc tạo khách hàng
    let existingCustomer = await Customer.findOne({ email: customer.email });
    if (!existingCustomer) {
      existingCustomer = await Customer.create({
        name: customer.name || "Khách lẻ",
        email: customer.email,
        phone: customer.phone || "",
        address: customer.address || "",
        points: Math.floor(totalAmount / 1000),
      });
    } else {
      existingCustomer.points += Math.floor(totalAmount / 1000);
      await existingCustomer.save();
    }

    // 2️⃣ Kiểm tra tồn kho cho từng sản phẩm
    for (const item of products) {
      const prod = await Product.findById(item.product);
      if (!prod) return res.status(400).json({ message: `Sản phẩm ${item.product} không tồn tại` });

      // Lấy Inventory và populate warehouse
      const inventories = await Inventory.find({ product: item.product }).populate({
        path: "warehouse",
        select: "branch name",
      });

      // Chọn inventory thuộc branch đặt hàng
      const inventory = inventories.find(inv => inv.warehouse?.branch.toString() === branch);

      if (!inventory) {
        return res.status(400).json({ message: `Sản phẩm ${prod.name} không có trong chi nhánh này` });
      }

      if (inventory.quantity < item.quantity) {
        return res.status(400).json({ message: `Sản phẩm ${prod.name} tại chi nhánh không đủ tồn kho` });
      }

      // Lưu inventory để trừ tồn kho sau
      item.inventoryId = inventory._id;
    }

    // 3️⃣ Trừ tồn kho (atomic update)
    for (const item of products) {
      await Inventory.findByIdAndUpdate(
        item.inventoryId,
        { $inc: { quantity: -item.quantity } },
        { new: true }
      );
    }

    // 4️⃣ Tạo đơn hàng
    const newOrder = await Order.create({
      customer: existingCustomer._id,
      branch,
      products,
      totalAmount,
      paymentMethod,
      status: "Đang xử lý",
    });

    // 5️⃣ Cập nhật doanh thu chi nhánh
    await Branch.findByIdAndUpdate(branch, { $inc: { revenue: totalAmount } });


    // req.io.to("admin").emit("newOrder", {
    //   message: "Có đơn hàng mới!",
    //   order: newOrder,
    //   customer: existingCustomer,
    // });

    // req.io.to("staff").emit("newOrder", {
    //   message: "Có đơn hàng mới!",
    //   order: newOrder,
    //   customer: existingCustomer,
    // });


    res.status(201).json({
      message: "Tạo đơn hàng thành công",
      order: newOrder,
      customer: existingCustomer,
    });
  } catch (error) {
    console.error("Lỗi tạo order:", error);
    res.status(500).json({ message: "Lỗi server", error });
  }
};



// 📌 Lấy tất cả đơn hàng
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer")
      .populate("branch")
      .populate("products.product");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};

// 📌 Lấy đơn hàng theo ID
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer")
      .populate("branch")
      .populate("products.product");
    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};

// 📌 Hủy đơn hàng
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "canceled" },
      { new: true }
    ).populate("customer branch products.product");

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
    res.json({ message: "Đã hủy đơn hàng", order });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};

// 📌 Cập nhật trạng thái đơn hàng
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("customer branch products.product");

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
    res.json({ message: "Cập nhật trạng thái thành công", order });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};

// 📊 Thống kê doanh thu theo phương thức thanh toán
const statsByPayment = async (req, res) => {
  try {
    const stats = await Order.aggregate([
      { $match: { status: "paid" } },
      {
        $group: {
          _id: "$paymentMethod",
          totalRevenue: { $sum: "$totalAmount" },
          count: { $sum: 1 },
        },
      },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  cancelOrder,
  updateOrderStatus,
  statsByPayment,
};
