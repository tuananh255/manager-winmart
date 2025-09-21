import { useState, useEffect } from "react";

export default function CustomerForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    rank: "Normal",
    points: 0,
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
      className="w-full bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <div>
        <label className="block font-medium mb-1">Tên</label>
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
        <label className="block font-medium mb-1">Địa chỉ</label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      <div>
        <label className="block font-medium mb-1">Hạng khách</label>
        <select
          name="rank"
          value={form.rank}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        >
          <option value="Normal">Normal</option>
          <option value="Silver">Silver</option>
          <option value="Gold">Gold</option>
          <option value="VIP">VIP</option>
        </select>
      </div>

      <div>
        <label className="block font-medium mb-1">Điểm</label>
        <input
          type="number"
          name="points"
          value={form.points}
          onChange={handleChange}
          className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Lưu
      </button>
    </form>
  );
}
