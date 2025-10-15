const Category = require("../models/category.model");
const slugify = require("slugify");
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lấy 1 danh mục
const getCategory = async (req, res) => {
  try {
    console.log(req.params.id)
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Thêm danh mục
const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Tạo slug tự động từ tên (hỗ trợ tiếng Việt)
    const slug = slugify(name, { lower: true, locale: "vi" });

    // Kiểm tra trùng slug (để tránh 2 danh mục trùng nhau)
    const existed = await Category.findOne({ slug });
    if (existed) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const category = new Category({ name, description, slug });
    await category.save();

    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// 🟢 Cập nhật danh mục (tự động cập nhật slug nếu đổi tên)
const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updateData = { description };

    if (name) {
      updateData.name = name;
      updateData.slug = slugify(name, { lower: true, locale: "vi" });
    }

    const category = await Category.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// Xóa danh mục
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getCategory,createCategory,updateCategory,deleteCategory,getAllCategories
}