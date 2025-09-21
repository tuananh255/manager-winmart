import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductForm from "./ProductForm";
import toast from "react-hot-toast";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/get/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);
  
  const handleSubmit = async (data) => {
    try {
      await axios.put(`http://localhost:5000/api/products/update/${id}`, data);
      toast.success("Sản phẩm đã được cập nhật thành công!");
      setTimeout(() => navigate("/admin-dashboard/products"), 700);
    } catch (err) {
      console.error("Error cập nhật sản phẩm:", err);
    }
  };

  if (!product) return <p>Đang tải...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cập nhật sản phẩm</h1>
      <ProductForm onSubmit={handleSubmit} initialData={product} />
    </div>
  );
}
