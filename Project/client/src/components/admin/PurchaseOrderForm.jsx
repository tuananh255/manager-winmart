import { useEffect, useState } from "react";
import axios from "axios";

export default function PurchaseOrderForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    supplier: "",
    warehouse: "",
    products: [],
    status: "pending",
  });

  const [suppliers, setSuppliers] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchSuppliers();
    fetchWarehouses();
    fetchProducts();

    if (initialData) {
      setForm({
        supplier: initialData.supplier?._id || "",
        warehouse: initialData.warehouse?._id || "",
        products: initialData.products || [],
        status: initialData.status,
      });
    }
  }, [initialData]);

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/suppliers/getall");
      setSuppliers(res.data || []);
    } catch (err) {
      console.error(err);
      setSuppliers([]);
    }
  };

  const fetchWarehouses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/warehouses/getall");
      setWarehouses(res.data || []);
    } catch (err) {
      console.error(err);
      setWarehouses([]);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products/getall");
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
      setProducts([]);
    }
  };

  const handleChange = (key, value) => setForm({ ...form, [key]: value });

  const handleProductChange = (index, field, value) => {
    const newProducts = [...form.products];
    newProducts[index][field] = value;
    setForm({ ...form, products: newProducts });
  };

  const addProductRow = () =>
    setForm({
      ...form,
      products: [...form.products, { product: "", quantity: 1, unitPrice: 0 }],
    });

  const removeProductRow = (index) =>
    setForm({
      ...form,
      products: form.products.filter((_, i) => i !== index),
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalAmount = form.products.reduce(
      (sum, p) => sum + p.quantity * p.unitPrice,
      0
    );
    onSubmit({ ...form, totalAmount });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {initialData ? "Cập nhật đơn nhập hàng" : "Thêm đơn nhập hàng"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Supplier */}
        <div>
          <label className="block font-medium mb-1">Nhà cung cấp</label>
          <select
            value={form.supplier}
            onChange={(e) => handleChange("supplier", e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">-- Chọn nhà cung cấp --</option>
            {suppliers.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Warehouse */}
        <div>
          <label className="block font-medium mb-1">Kho nhập</label>
          <select
            value={form.warehouse}
            onChange={(e) => handleChange("warehouse", e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">-- Chọn kho --</option>
            {warehouses.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name} ({w.location})
              </option>
            ))}
          </select>
        </div>

        {/* Products */}
        <div>
          <label className="block font-medium mb-2">Danh sách sản phẩm</label>
          <div className="overflow-x-auto border rounded mb-2">
            <table className="w-full table-auto border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Sản phẩm</th>
                  <th className="border p-2">Số lượng</th>
                  <th className="border p-2">Giá nhập</th>
                  <th className="border p-2">Thành tiền</th>
                  <th className="border p-2">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {form.products.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="border p-2">
                      <select
                        value={p.product}
                        onChange={(e) =>
                          handleProductChange(i, "product", e.target.value)
                        }
                        className="w-full border px-2 py-1 rounded"
                        required
                      >
                        <option value="">-- Chọn sản phẩm --</option>
                        {products.map((prod) => (
                          <option key={prod._id} value={prod._id}>
                            {prod.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        min="1"
                        value={p.quantity}
                        onChange={(e) =>
                          handleProductChange(i, "quantity", Number(e.target.value))
                        }
                        className="w-full border px-2 py-1 rounded"
                      />
                    </td>
                    <td className="border p-2">
                      <input
                        type="number"
                        min="0"
                        value={p.unitPrice}
                        onChange={(e) =>
                          handleProductChange(i, "unitPrice", Number(e.target.value))
                        }
                        className="w-full border px-2 py-1 rounded"
                      />
                    </td>
                    <td className="border p-2">
                      {(p.quantity * p.unitPrice).toLocaleString()} ₫
                    </td>
                    <td className="border p-2 text-center">
                      <button
                        type="button"
                        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        onClick={() => removeProductRow(i)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={addProductRow}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            + Thêm sản phẩm
          </button>
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium mb-1">Trạng thái</label>
          <select
            value={form.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="pending">Đang chờ</option>
            <option value="completed">Hoàn tất</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Lưu
          </button>
        </div>
      </form>
    </div>
  );
}
