import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import WarehouseForm from "../../components/admin/WarehouseForm";
import toast from "react-hot-toast";

export default function AddWarehouse() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/warehouses/create", data);
      toast.success("Kho hàng đã tạo thành công!");
      setTimeout(() =>navigate("/admin-dashboard/warehouses"),700);
      navigate("/admin-dashboard/warehouses");
    } catch (err) {
      console.error("Lỗi thêm kho:", err);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Thêm kho hàng</h1>
        <Link
          to="/admin-dashboard/warehouses"
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Quay lại
        </Link>
      </div>
      <WarehouseForm onSubmit={handleSubmit} />
    </div>
  );
}
