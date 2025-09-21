import { useState, useEffect } from "react";

export default function SupplierForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
  });

  useEffect(() => {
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
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full"
    >
      <div>
        <label className="block font-medium mb-1">Tên nhà cung cấp</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Người liên hệ</label>
        <input
          type="text"
          name="contactPerson"
          value={form.contactPerson}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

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

      <div>
        <label className="block font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Địa chỉ</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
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
