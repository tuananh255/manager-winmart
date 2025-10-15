const Product = require("../models/product.model");
const Inventory = require("../models/inventory.model");
const Category = require("../models/category.model");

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
const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { exclude } = req.query; // id sản phẩm hiện tại

    // Lấy tất cả sản phẩm cùng danh mục
    let products = await Product.find({ category: categoryId })
      .populate("category")
      .lean();

    // Loại bỏ chính sản phẩm hiện tại (nếu có truyền exclude)
    if (exclude) {
      products = products.filter(p => p._id.toString() !== exclude);
    }

    // Lấy tồn kho
    const inventories = await Inventory.find().lean();

    // Map tồn kho vào products
    const productsWithStock = products.map(p => {
      const totalStock = inventories
        .filter(i => i.product.toString() === p._id.toString())
        .reduce((sum, i) => sum + i.quantity, 0);
      return { ...p, stock: totalStock };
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
const getProductsByCategorySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Tìm category theo slug
    const category = await Category.findOne({ slug });
    if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục" });

    // Lấy sản phẩm thuộc danh mục đó
    let products = await Product.find({ category: category._id })
      .populate("category")
      .lean();

    // Lấy tồn kho
    const inventories = await Inventory.find().lean();

    const productsWithStock = products.map(p => {
      const totalStock = inventories
        .filter(i => i.product.toString() === p._id.toString())
        .reduce((sum, i) => sum + i.quantity, 0);
      return { ...p, stock: totalStock };
    });

    res.status(200).json(productsWithStock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const addReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Điểm đánh giá không hợp lệ" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    const reviewer = name?.trim() || "Ẩn danh";

    // 🔍 Kiểm tra nếu người này đã đánh giá trước đó
    const existingReviewIndex = product.reviews.findIndex(
      (r) => r.name === reviewer
    );

    if (existingReviewIndex !== -1) {
      // 🔁 Cập nhật đánh giá cũ
      product.reviews[existingReviewIndex] = {
        ...product.reviews[existingReviewIndex],
        rating,
        comment,
        updatedAt: new Date(),
      };
    } else {
      // 🆕 Thêm đánh giá mới
      const newReview = {
        name: reviewer,
        rating,
        comment,
        createdAt: new Date(),
      };
      product.reviews.unshift(newReview);
    }

    // 📊 Cập nhật rating trung bình
    const total = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    const average = total / product.reviews.length;
    product.averageRating = Math.round(average * 10) / 10;

    await product.save();

    return res.status(200).json({
      message:
        existingReviewIndex !== -1
          ? "Cập nhật đánh giá thành công!"
          : "Đánh giá thành công!",
      reviews: product.reviews,
      averageRating: product.averageRating,
    });
  } catch (error) {
    console.error("❌ Lỗi khi thêm đánh giá:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  deleteProduct,
  updateProduct,
  createProduct,
  getProductById,
  getAllProducts,getProductsByCategory,getProductsByCategorySlug,addReview
};
