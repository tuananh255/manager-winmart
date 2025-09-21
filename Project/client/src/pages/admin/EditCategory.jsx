import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import CategoryForm from "../../components/admin/CategoryForm";
import toast from "react-hot-toast";


export default function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  useEffect(() => {
    axios.get(`http://localhost:5000/api/categories/get/${id}`)
      .then((res) => setCategory(res.data))
      .catch((err) => console.error("Error fetch category:", err));
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/categories/update/${id}`, data);
      toast.success("Danh mục đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/categories"), 700);
    } catch (err) {
      console.error("Error update category:", err);
    }
  };

  if (!category) return <p>Đang tải...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Sửa danh mục</h1>
        <Link
          to="/admin-dashboard/categories"
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
        >
          Quay lại
        </Link>
      </div>
      <CategoryForm onSubmit={handleSubmit} initialData={category} />
    </div>
  );
}
