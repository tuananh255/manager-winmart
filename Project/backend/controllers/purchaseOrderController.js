const PurchaseOrder = require("../models/purchaseOrder.model");
const Inventory = require("../models/inventory.model");

/**
 * CREATE - Tạo đơn nhập hàng
 */
exports.createOrder = async (req, res) => {
  try {
    const { supplier, warehouse, products, totalAmount, status } = req.body;

    const order = await PurchaseOrder.create({
      supplier,
      warehouse,
      products,
      totalAmount,
      status,
    });

    // Nếu đơn nhập hoàn tất thì cập nhật tồn kho
    if (status === "completed") {
      for (const item of products) {
        let inventory = await Inventory.findOne({
          product: item.product,
          warehouse,
        });

        if (inventory) {
          inventory.quantity += item.quantity;
          await inventory.save();
        } else {
          await Inventory.create({
            product: item.product,
            warehouse,
            quantity: item.quantity,
          });
        }
      }
    }

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * READ ALL - Lấy danh sách đơn nhập hàng
 */
exports.getOrders = async (req, res) => {
  try {
    const orders = await PurchaseOrder.find()
      .populate("supplier", "name phone")
      .populate("warehouse", "name location")
      .populate("products.product", "name unit price");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * READ ONE - Lấy chi tiết 1 đơn nhập hàng
 */
exports.getOrderById = async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id)
      .populate("supplier", "name phone")
      .populate("warehouse", "name location")
      .populate("products.product", "name unit price");

    if (!order) return res.status(404).json({ error: "Purchase order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * UPDATE - Cập nhật đơn nhập hàng
 */
exports.updateOrder = async (req, res) => {
  try {
    const oldOrder = await PurchaseOrder.findById(req.params.id);
    if (!oldOrder) return res.status(404).json({ error: "Order not found" });

    const updatedOrder = await PurchaseOrder.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // Nếu chuyển từ pending -> completed thì cập nhật tồn kho
    if (oldOrder.status === "pending" && updatedOrder.status === "completed") {
      for (const item of updatedOrder.products) {
        let inventory = await Inventory.findOne({
          product: item.product,
          warehouse: updatedOrder.warehouse,
        });

        if (inventory) {
          inventory.quantity += item.quantity;
          await inventory.save();
        } else {
          await Inventory.create({
            product: item.product,
            warehouse: updatedOrder.warehouse,
            quantity: item.quantity,
          });
        }
      }
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * DELETE - Xóa đơn nhập hàng
 */
exports.deleteOrder = async (req, res) => {
  try {
    const order = await PurchaseOrder.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    if (order.status === "completed") {
      return res.status(400).json({ error: "Cannot delete a completed order" });
    }

    await PurchaseOrder.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
