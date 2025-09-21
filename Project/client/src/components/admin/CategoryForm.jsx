import { useState, useEffect } from "react";

export default function CategoryForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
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
            <label className="block font-medium mb-1">Tên danh mục</label>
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
            <label className="block font-medium mb-1">Mô tả</label>
            <textarea
            name="description"
            value={form.description}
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
