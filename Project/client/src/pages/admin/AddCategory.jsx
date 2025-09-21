import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import CategoryForm from "../../components/admin/CategoryForm";

export default function AddCategory() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/categories/create", data);

      toast.success("Danh mục đã được thêm thành công!");

      // Chuyển trang sau 1.5s
      setTimeout(() => navigate("/admin-dashboard/categories"), 700);
    } catch (err) {
      console.error("Error thêm danh mục:", err);
      toast.error("Thêm danh mục thất bại!");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Thêm danh mục</h1>
        <Link
          to="/admin-dashboard/categories"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
        >
          Quay lại
        </Link>
      </div>

      <CategoryForm onSubmit={handleSubmit} />
    </div>
  );
}
