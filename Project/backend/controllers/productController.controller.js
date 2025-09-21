const Product = require("../models/product.model");
const Inventory = require("../models/inventory.model");

// Lấy tất cả sản phẩm kèm tồn kho
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category").lean();

    // Lấy tồn kho từ Inventory
    const inventories = await Inventory.find().populate("warehouse").lean();

    // Map tồn kho vào products (tính tổng số lượng)
    const productsWithStock = products.map(p => {
      const totalStock = inventories
        .filter(i => i.product.toString() === p._id.toString())
        .reduce((sum, i) => sum + i.quantity, 0);

      return { ...p, stock: totalStock }; // stock = số, không còn lỗi render
    });

    res.status(200).json(productsWithStock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy sản phẩm theo ID kèm tồn kho
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category").lean();
    if (!product) return res.status(404).json({ message: "Product not found" });

    const inventories = await Inventory.find({ product: product._id })
      .populate("warehouse")
      .lean();

    const stock = inventories.map(i => ({
      warehouse: i.warehouse ? i.warehouse.name : null,
      quantity: i.quantity,
    }));

    res.status(200).json({ ...product, stock });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tạo sản phẩm mới
const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cập nhật sản phẩm
const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Xóa sản phẩm
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  deleteProduct,
  updateProduct,
  createProduct,
  getProductById,
  getAllProducts,
};
