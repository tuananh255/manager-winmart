import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import InventoryForm from "../../components/admin/InventoryForm";
import toast from "react-hot-toast";

export default function AddInventory() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/inventories/create", data);
      toast.success("Tồn kho đã tạo thành công!");
      setTimeout(() =>navigate("/admin-dashboard/inventories"),700);
    } catch (err) {
      console.error("Error thêm tồn kho:", err);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Thêm tồn kho</h1>
        <Link to="/admin-dashboard/inventories" className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
          Quay lại
        </Link>
      </div>
      <InventoryForm onSubmit={handleSubmit} />
    </div>
  );
}
