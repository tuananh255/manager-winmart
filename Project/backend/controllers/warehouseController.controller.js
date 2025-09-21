const Warehouse = require("../models/warehouse.model");

// Lấy danh sách tất cả kho (kèm chi nhánh)
const getAllWarehouses = async (req, res) => {
  try {
    const warehouses = await Warehouse.find().populate("branch", "name location");
    res.status(200).json(warehouses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy chi tiết 1 kho theo ID (kèm chi nhánh)
const getWarehouseById = async (req, res) => {
  try {
    const warehouse = await Warehouse.findById(req.params.id).populate("branch", "name location");
    if (!warehouse) return res.status(404).json({ message: "Warehouse not found" });
    res.status(200).json(warehouse);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tạo kho mới (phải có branch)
const createWarehouse = async (req, res) => {
  try {
    const { name, location, branch, manager, phone } = req.body;

    if (!branch) {
      return res.status(400).json({ message: "Branch is required" });
    }

    const warehouse = new Warehouse({ name, location, branch, manager, phone });
    const savedWarehouse = await warehouse.save();
    res.status(201).json(savedWarehouse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cập nhật kho
const updateWarehouse = async (req, res) => {
  try {
    const { name, location, branch, manager, phone } = req.body;

    const updatedWarehouse = await Warehouse.findByIdAndUpdate(
      req.params.id,
      { name, location, branch, manager, phone },
      { new: true }
    );

    if (!updatedWarehouse) return res.status(404).json({ message: "Warehouse not found" });
    res.status(200).json(updatedWarehouse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Xóa kho
const deleteWarehouse = async (req, res) => {
  try {
    const deletedWarehouse = await Warehouse.findByIdAndDelete(req.params.id);
    if (!deletedWarehouse) return res.status(404).json({ message: "Warehouse not found" });
    res.status(200).json({ message: "Warehouse deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy danh sách kho theo chi nhánh
const getWarehousesByBranch = async (req, res) => {
  try {
    const warehouses = await Warehouse.find({ branch: req.params.branchId }).populate("branch", "name");
    res.status(200).json(warehouses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
  getWarehousesByBranch,
};
