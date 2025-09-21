import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import CustomerForm from "../../components/admin/CustomerForm";
import toast from "react-hot-toast";

export default function EditCustomer() {
  const [customer, setCustomer] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/customers/get/${id}`).then((res) => {
      setCustomer(res.data);
    });
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/customers/update/${id}`, data);
      toast.success("Khách hàng đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/customers"), 700);
    } catch (err) {
      console.error("Error cập nhật khách hàng:", err);
    }
  };

  if (!customer) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-full">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Cập nhật khách hàng</h1>
        <Link
          to="/admin-dashboard/customers"
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
        >
          Quay lại
        </Link>
      </div>

      <div className="w-full">
        <CustomerForm onSubmit={handleSubmit} initialData={customer} />
      </div>
    </div>
  );
}
