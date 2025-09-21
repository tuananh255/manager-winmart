import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import WarehouseForm from "../../components/admin/WarehouseForm";
import toast from "react-hot-toast";
import Meta from "../../components/Meta";

export default function EditWarehouse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [warehouse, setWarehouse] = useState(null);

  useEffect(() => {
  axios
    .get(`http://localhost:5000/api/warehouses/get/${id}`)
    .then((res) => {
      const data = res.data;
      // Nếu branch là object thì gán lại thành _id
      setWarehouse({
        ...data,
        branch: data.branch?._id || data.branch || ""
      });
    })
    .catch((err) => console.error("Lỗi lấy thông tin kho:", err));
}, [id]);


  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/warehouses/update/${id}`, data);
      toast.success("Kho hàng đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/warehouses"), 700);
    } catch (err) {
      console.error("Lỗi cập nhật kho:", err);
    }
  };

  if (!warehouse) return <p>Đang tải...</p>;

  return (
    <div>
      <Meta title="Cập nhật kho hàng" keywords='Cập nhật kho hàng' />
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Chỉnh sửa kho hàng</h1>
        <Link
          to="/admin-dashboard/warehouses"
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Quay lại
        </Link>
      </div>
      <WarehouseForm onSubmit={handleSubmit} initialData={warehouse} />
    </div>
  );
}
