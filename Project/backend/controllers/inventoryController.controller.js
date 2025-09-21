const Inventory = require("../models/inventory.model");
const Product = require("../models/product.model");
const Warehouse = require("../models/warehouse.model");

// Lấy tất cả tồn kho
const getAllInventories = async (req, res) => {
  try {
    const inventories = await Inventory.find()
      .populate("product", "name price unit")
      .populate({
        path: "warehouse",
        select: "name location branch",
        populate: { path: "branch", select: "name location" },
      });

    res.status(200).json(inventories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy tồn kho theo ID
const getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id)
      .populate("product", "name price unit")
      .populate({
        path: "warehouse",
        select: "name location branch",
        populate: { path: "branch", select: "name location" },
      });

    if (!inventory) return res.status(404).json({ message: "Inventory not found" });
    res.status(200).json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tạo hoặc tăng tồn kho
const createInventory = async (req, res) => {
  try {
    const { product, warehouse, quantity, minStock } = req.body;

    let inventory = await Inventory.findOne({ product, warehouse });

    if (inventory) {
      inventory.quantity += quantity;
      if (minStock !== undefined) inventory.minStock = minStock;
      await inventory.save();
    } else {
      inventory = new Inventory({ product, warehouse, quantity, minStock });
      await inventory.save();
    }

    res.status(201).json(inventory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cập nhật tồn kho
const updateInventory = async (req, res) => {
  try {
    const { product, warehouse, quantity, minStock } = req.body;

    const inventory = await Inventory.findByIdAndUpdate(
      req.params.id,
      { product, warehouse, quantity, minStock },
      { new: true }
    );

    if (!inventory) return res.status(404).json({ message: "Inventory not found" });

    res.status(200).json(inventory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Xóa tồn kho
const deleteInventory = async (req, res) => {
  try {
    const deletedInventory = await Inventory.findByIdAndDelete(req.params.id)
      .populate("product", "name")
      .populate({
        path: "warehouse",
        select: "name",
        populate: { path: "branch", select: "name" },
      });

    if (!deletedInventory) return res.status(404).json({ message: "Inventory not found" });

    res.status(200).json({ message: "Inventory deleted successfully", deletedInventory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllInventories,
  getInventoryById,
  createInventory,
  updateInventory,
  deleteInventory,
};
