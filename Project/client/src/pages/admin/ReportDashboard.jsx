import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, BarChart, Bar
} from "recharts";

export default function ReportDashboard() {
  const [reports, setReports] = useState([]);
  const [branches, setBranches] = useState([]);
  const [branchId, setBranchId] = useState("");
  const [reportType, setReportType] = useState("revenue");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Lấy danh sách chi nhánh
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/branches/getall")
      .then((res) => setBranches(res.data))
      .catch((err) => console.error("Lỗi load chi nhánh:", err));
  }, []);

  // Lấy dữ liệu báo cáo
  useEffect(() => {
    setLoading(true);
    setError(null);

    let url = `http://localhost:5000/api/reports?reportType=${reportType}`;
    if (branchId) url += `&branch=${branchId}`;

    axios
      .get(url)
      .then((res) => setReports(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [branchId, reportType]);

  const chartData = reports.map((r) => ({
    period: r.period || "N/A",
    value: Number(r.data?.value || 0),
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">📊 Thống kê & Báo cáo</h1>

      {/* Bộ lọc */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          className="w-full sm:w-auto border rounded px-3 py-2"
          value={branchId}
          onChange={(e) => setBranchId(e.target.value)}
        >
          <option value="">Tất cả chi nhánh</option>
          {branches.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          className="w-full sm:w-auto border rounded px-3 py-2"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="revenue">Doanh thu</option>
          <option value="inventory">Tồn kho</option>
          <option value="customer">Khách hàng</option>
        </select>
      </div>

      {/* Loading & Error */}
      {loading && <p className="text-gray-500">Đang tải dữ liệu...</p>}
      {error && <p className="text-red-500">Lỗi: {error}</p>}

      {/* Chart */}
      {!loading && !error && reports.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-md">
          <ResponsiveContainer width="100%" height={350}>
            {reportType === "revenue" ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={2} />
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {/* Bảng chi tiết */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg shadow-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">#</th>
              <th className="px-4 py-2 border">Chi nhánh</th>
              <th className="px-4 py-2 border">Loại báo cáo</th>
              <th className="px-4 py-2 border">Kỳ</th>
              <th className="px-4 py-2 border">Giá trị</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, idx) => (
              <tr key={r._id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{idx + 1}</td>
                <td className="px-4 py-2 border">{r.branch?.name || "Toàn hệ thống"}</td>
                <td className="px-4 py-2 border">{r.reportType}</td>
                <td className="px-4 py-2 border">{r.period}</td>
                <td className="px-4 py-2 border">{Number(r.data?.value || 0).toLocaleString()}</td>
              </tr>
            ))}
            {reports.length === 0 && !loading && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Chưa có dữ liệu thống kê
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
