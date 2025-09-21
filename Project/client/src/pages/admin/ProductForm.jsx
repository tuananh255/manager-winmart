import { useState, useEffect } from "react";
import axios from "axios";

export default function ProductForm({ onSubmit, initialData }) {
  const [categories, setCategories] = useState([]);
  const [branches, setBranches] = useState([]);
  const [formData, setFormData] = useState(
    initialData || {
      name: "",
      category: "",
      price: "",
      costPrice: "",
      salePrice: "",
      unit: "",
      description: "",
      images: [], 
      expiryDate: "",
    }
  );
  const [previews, setPreviews] = useState(formData.images || []);

  // Load category + branch
  useEffect(() => {
    axios.get("http://localhost:5000/api/categories/getall").then(res =>
      setCategories(res.data)
    );
   
  }, []);
  useEffect(() => {
  if (initialData) {
    setFormData({
      name: initialData.name || "",
      category: initialData.category?._id || "",   // chỉ lấy _id
      price: initialData.price || 0,
      costPrice: initialData.costPrice || 0,
      salePrice: initialData.salePrice || 0,
      unit: initialData.unit || "",
      description: initialData.description || "",
      images: initialData.images || [],
      expiryDate: initialData.expiryDate
        ? new Date(initialData.expiryDate).toISOString().split("T")[0]
        : "",
      
    });
    setPreviews(initialData.images || []);
  }
}, [initialData]);

  // Upload nhiều ảnh
const handleUpload = async (e) => {
  const files = Array.from(e.target.files);
  if (!files.length) return;

  const uploadData = new FormData(); // đổi tên biến
  files.forEach((file) => uploadData.append("images", file)); // field = "images"

  try {
    const res = await axios.post("http://localhost:5000/api/upload", uploadData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const uploadedUrls = res.data.images; // backend trả mảng
    // update đúng state
    setFormData(prev => ({ ...prev, images: [...prev.images, ...uploadedUrls] }));
    setPreviews(prev => [...prev, ...uploadedUrls]);
  } catch (err) {
    console.error("Upload lỗi:", err);
  }
};


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Tồn kho theo chi nhánh
  const handleStockChange = (branchId, value) => {
    const updated = [...formData.stockByBranch];
    const index = updated.findIndex((s) => s.branch === branchId);
    if (index >= 0) {
      updated[index].quantity = value;
    } else {
      updated.push({ branch: branchId, quantity: value });
    }
    setFormData({ ...formData, stockByBranch: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Xóa ảnh khỏi list
  const handleRemoveImage = (url) => {
    setFormData({ ...formData, images: formData.images.filter(i => i !== url) });
    setPreviews(previews.filter(p => p !== url));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Tên sản phẩm */}
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Tên sản phẩm"
        className="w-full p-2 border rounded"
        required
      />

      {/* Danh mục */}
      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className="w-full p-2 border rounded"
        required
      >
        <option value="">-- Chọn danh mục --</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>{c.name}</option>
        ))}
      </select>

      {/* Giá bán */}
      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Giá bán"
        type="number"
        className="w-full p-2 border rounded"
        required
      />

      {/* Giá nhập */}
      <input
        name="costPrice"
        value={formData.costPrice}
        onChange={handleChange}
        placeholder="Giá nhập"
        type="number"
        className="w-full p-2 border rounded"
        required
      />

      {/* Giá khuyến mãi */}
      <input
        name="salePrice"
        value={formData.salePrice}
        onChange={handleChange}
        placeholder="Giá khuyến mãi"
        type="number"
        className="w-full p-2 border rounded"
      />

      {/* Đơn vị */}
      <input
        name="unit"
        value={formData.unit}
        onChange={handleChange}
        placeholder="Đơn vị (vd: Chai 390ml)"
        className="w-full p-2 border rounded"
        required
      />

      {/* Mô tả */}
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Mô tả sản phẩm"
        className="w-full p-2 border rounded"
      />

      {/* Hạn sử dụng */}
      <div>
        <label className="block mb-1 font-medium">Hạn sử dụng</label>
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {/* Upload nhiều ảnh */}
      <div>
        <label className="block font-medium mb-1">Ảnh sản phẩm</label>
        <input
          type="file"
          accept="image/*"
          name="images"
          multiple
          onChange={handleUpload}
          className="mb-2"
        />

        <div className="flex flex-wrap gap-2 mt-2">
          {previews.map((url) => (
            <div key={url} className="relative">
              <img src={url} alt="preview" className="w-24 h-24 object-cover rounded" />
              <button
                type="button"
                onClick={() => handleRemoveImage(url)}
                className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tồn kho theo chi nhánh */}
      

      {/* Submit */}
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Lưu sản phẩm
      </button>
    </form>
  );
}
