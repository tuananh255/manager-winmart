import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import InventoryForm from "../../components/admin/InventoryForm";
import toast from "react-hot-toast";
import Meta from "../../components/Meta";

export default function EditInventory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [inventory, setInventory] = useState(null);
  console.log(inventory)
  useEffect(() => {
    axios.get(`http://localhost:5000/api/inventories/get/${id}`)
      .then(res => {
        const data = res.data;
        setInventory({
          ...data,
          product: data.product?._id || data.product,
          warehouse: data.warehouse?._id || data.warehouse,
        });
      })
      .catch(err => console.error("Error fetch inventory:", err));
  }, [id]);


  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/inventories/update/${id}`, data);
      toast.success("Tồn kho đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/inventories"), 700);
    } catch (err) {
      console.error("Error update inventory:", err);
    }
  };

  if (!inventory) return <p>Đang tải...</p>;

  return (
    <div>
      <Meta title="Cập nhật tồn kho" keywords='Cập nhật tồn kho' />
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Sửa tồn kho</h1>
        <Link to="/admin-dashboard/inventories" className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">
          Quay lại
        </Link>
      </div>
      <InventoryForm onSubmit={handleSubmit} initialData={inventory} />
    </div>
  );
}
