import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import SupplierForm from "../../components/admin/SupplierForm";
import toast from "react-hot-toast";

export default function EditSupplier() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/suppliers/get/${id}`).then((res) => {
      setSupplier(res.data);
    });
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/suppliers/update/${id}`, data);
      toast.success("Nhà cung cấp đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/suppliers"), 700);
    } catch (err) {
      console.error("Error cập nhật nhà cung cấp:", err);
    }
  };

  if (!supplier) return <p>Đang tải dữ liệu...</p>;

  return (
    <div>
      <div className="flex gap-5 mb-4 items-center">
        <h1 className="text-2xl font-bold">Cập nhật nhà cung cấp</h1>
        <Link
          to="/admin-dashboard/suppliers"
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          ← Quay lại
        </Link>
      </div>
      <SupplierForm onSubmit={handleSubmit} initialData={supplier} />
    </div>
  );
}
