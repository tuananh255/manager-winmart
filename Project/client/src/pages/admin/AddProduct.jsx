import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductForm from "./ProductForm";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export default function AddProduct() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/products/create", data);
      toast.success("Sản phẩm đã tạo thành công!");
      setTimeout(() =>navigate("/admin-dashboard/products"),700);
    } catch (err) {
      console.error("Error thêm sản phẩm:", err);
    }
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Thêm sản phẩm</h1>

        <Link
          to="/admin-dashboard/products"
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
        >
          <ArrowLeft size={18} />
          <span>Quay lại</span>
        </Link>
      </div>

      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}
