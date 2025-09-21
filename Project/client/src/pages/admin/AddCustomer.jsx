import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import CustomerForm from "../../components/admin/CustomerForm";
import toast from "react-hot-toast";

export default function AddCustomer() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await axios.post("http://localhost:5000/api/customers/create", data);
      toast.success("Người dùng đã tạo thành công!");
      setTimeout(() =>navigate("/admin-dashboard/customers"),700);
    } catch (err) {
      console.error("Error thêm khách hàng:", err);
    }
  };

  return (
    <div className="p-6 max-w-full">
        <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Thêm mớI khách hàng</h1>
            <Link
            to="/admin-dashboard/customers"
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
            Quay lại
            </Link>
        </div>
        <div className="w-full">
            <CustomerForm onSubmit={handleSubmit} />

        </div>
    </div>
  );
}
