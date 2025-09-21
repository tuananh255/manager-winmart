import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import SupplierForm from "../../components/admin/SupplierForm";
import toast from "react-hot-toast";


export default function AddSupplier() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/suppliers/create", data);
      toast.success("Nhà cung cấp đã tạo thành công!");
      setTimeout(() =>navigate("/admin-dashboard/suppliers"),700);
      navigate("/admin-dashboard/suppliers");
    } catch (err) {
      console.error("Error thêm nhà cung cấp:", err);
    }
  };

  return (
    <div>
      <div className="flex gap-5 mb-4 items-center">
        <h1 className="text-2xl font-bold">Thêm nhà cung cấp</h1>
        <Link
          to="/admin-dashboard/suppliers"
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
        >
          ← Quay lại
        </Link>
      </div>
      <SupplierForm onSubmit={handleSubmit} />
    </div>
  );
}
