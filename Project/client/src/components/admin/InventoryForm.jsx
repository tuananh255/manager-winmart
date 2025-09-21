import { useState, useEffect } from "react";
import axios from "axios";

export default function InventoryForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
    product: "",
    warehouse: "",
    quantity: 0,
    minStock: 0,
  });

  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  useEffect(() => {
    if (initialData) {
      setForm({
        product: initialData.product?._id || initialData.product || "",
        warehouse: initialData.warehouse?._id || initialData.warehouse || "",
        quantity: initialData.quantity || 0,
        minStock: initialData.minStock || 0,
      });
    }

    // Load dữ liệu chọn lựa
    axios.get("http://localhost:5000/api/products/getall").then(res => setProducts(res.data));
    axios.get("http://localhost:5000/api/warehouses/getall").then(res => setWarehouses(res.data));
  }, [initialData]);



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full">
      <div>
        <label className="block font-medium mb-1">Sản phẩm</label>
        <select name="product" value={form.product} onChange={handleChange} required
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500">
          <option value="">-- Chọn sản phẩm --</option>
          {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
      </div>


      <div>
        <label className="block font-medium mb-1">Kho</label>
        <select name="warehouse" value={form.warehouse} onChange={handleChange} required
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500">
          <option value="">-- Chọn kho --</option>
          {warehouses.map(w => <option key={w._id} value={w._id}>{w.name}</option>)}
        </select>
      </div>

      <div>
        <label className="block font-medium mb-1">Số lượng</label>
        <input type="number" name="quantity" value={form.quantity} onChange={handleChange} min={0} required
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"/>
      </div>

      <div>
        <label className="block font-medium mb-1">Min Stock <span className="text-red-500 text-[12px] font-bold">( Cảnh báo: "Sản phẩm gần hết hàng !" )</span></label>
        <input type="number" name="minStock" value={form.minStock} onChange={handleChange} min={0}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"/>
      </div>

      <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
        Lưu
      </button>
    </form>
  );
}
