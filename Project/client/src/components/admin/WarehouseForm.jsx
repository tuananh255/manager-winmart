import { useState, useEffect } from "react";
import axios from "axios";

export default function WarehouseForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
    name: "",
    location: "",
    manager: "",
    phone: "",
    branch: "",
  });
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/branches/getall")
      .then(res => setBranches(res.data))
      .catch(err => console.error("Lỗi lấy chi nhánh:", err));

    if (initialData) setForm(initialData);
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
      {/* Tên kho */}
      <div>
        <label className="block font-medium mb-1">Tên kho</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      {/* Địa chỉ */}
      <div>
        <label className="block font-medium mb-1">Địa chỉ</label>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      {/* Người quản lý */}
      <div>
        <label className="block font-medium mb-1">Người quản lý</label>
        <input
          type="text"
          name="manager"
          value={form.manager}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      {/* Số điện thoại */}
      <div>
        <label className="block font-medium mb-1">Số điện thoại</label>
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      {/* Chọn chi nhánh */}
      <div>
        <label className="block font-medium mb-1">Chi nhánh</label>
        <select
          name="branch"
          value={form.branch || ""}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        >
          <option value="">-- Chọn chi nhánh --</option>
          {branches.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Lưu
      </button>
    </form>
  );
}
