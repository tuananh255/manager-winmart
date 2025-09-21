import { useState, useEffect } from "react";
import axios from "axios";
import { FiTrash2 } from "react-icons/fi";

export default function SalesPage() {
  const [products, setProducts] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [cart, setCart] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({ email: "", name: "", phone: "", address: "" });
  const [cash, setCash] = useState("");
  const [change, setChange] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    axios.get("http://localhost:5000/api/products/getall").then(res => setProducts(res.data));
    axios.get("http://localhost:5000/api/branches/getall").then(res => setBranches(res.data));
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(p => p._id === product._id);
      if (exist) {
        return prev.map(p => p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(p => p._id !== id));
  const changeQuantity = (id, qty) => {
    if (qty < 1) return;
    setCart(prev => prev.map(p => p._id === id ? { ...p, quantity: qty } : p));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCashChange = (val) => {
    setCash(val);
    const num = Number(val);
    setChange(num >= total ? num - total : 0);
  };

  const handleSubmit = async () => {
    if (!selectedBranch) return alert("Vui lòng chọn chi nhánh!");
    if (paymentMethod === "cash" && Number(cash) < total)
      return alert("Số tiền khách đưa chưa đủ!");

    try {
      if (paymentMethod === "momo") {
        const res = await axios.post("http://localhost:5000/api/momo/create", {
          amount: total,
          orderInfo: `Thanh toán đơn hàng tại chi nhánh ${selectedBranch}`,
          customer,
          branch: selectedBranch,
          products: cart.map(p => ({ product: p._id, quantity: p.quantity, price: p.price })),
        });
        if (res.data?.payUrl) window.location.href = res.data.payUrl;
        else alert("Không tạo được link thanh toán MoMo");
      } else {
        await axios.post("http://localhost:5000/api/orders/create", {
          customer,
          branch: selectedBranch,
          products: cart.map(p => ({ product: p._id, quantity: p.quantity, price: p.price })),
          totalAmount: total,
          paymentMethod,
        });
        alert("Thanh toán thành công!");
        setCart([]); setCheckoutOpen(false); setCustomer({ email: "", name: "", phone: "", address: "" });
        setCash(""); setChange(0); setPaymentMethod("cash");
      }
    } catch (err) {
      console.error(err); alert("Có lỗi xảy ra khi xử lý thanh toán!");
    }
  };

  const handlePrev = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));

  return (
    <div className="bg-gray-100 min-h-screen p-3 sm:p-4 lg:p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Danh sách sản phẩm */}
        <div className="flex-1 bg-white rounded-xl shadow-lg p-3 sm:p-4 flex flex-col">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            className="w-full p-2 sm:p-3 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 overflow-y-auto max-h-[70vh]">
            {currentProducts.map((p) => (
              <div
                key={p._id}
                className="border rounded-lg p-2 sm:p-3 flex flex-col hover:shadow-md transition cursor-pointer"
                onClick={() => addToCart(p)}
              >
                <img
                  src={p.images?.[0]}
                  alt={p.name}
                  className="w-full h-24 sm:h-32 object-cover rounded-md mb-2"
                />
                <h3 className="text-xs sm:text-sm font-semibold line-clamp-2">{p.name}</h3>
                <p className="text-xs text-gray-500">{p.unit}</p>
                <div className="mt-1 sm:mt-2 flex justify-between items-center">
                  <span className="text-green-600 font-bold text-sm sm:text-base">
                    {p.price.toLocaleString()}₫
                  </span>
                  <button className="bg-green-600 text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm hover:bg-green-700">
                    Thêm
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-2">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>
              <span className="text-sm">{currentPage} / {totalPages}</span>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Giỏ hàng */}
        <div className="w-full lg:w-96 bg-white rounded-xl shadow-lg p-3 sm:p-4 flex flex-col">
          <h2 className="text-lg sm:text-xl font-bold mb-3 text-center">Giỏ hàng</h2>
          <div className="flex-1 overflow-y-auto max-h-[40vh] sm:max-h-[60vh]">
            {cart.length === 0 && <p className="text-gray-500 text-center mt-5 text-sm">Chưa có sản phẩm</p>}
            {cart.map((item) => (
              <div key={item._id} className="flex items-center justify-between border-b py-2">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.unit}</p>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => changeQuantity(item._id, Number(e.target.value))}
                    className="w-14 sm:w-16 border rounded-lg p-1 mt-1 text-xs sm:text-sm"
                  />
                </div>
                <div className="flex flex-col items-end">
                  <p className="font-bold text-green-600 text-sm sm:text-base">
                    {(item.price * item.quantity).toLocaleString()}₫
                  </p>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-red-500 hover:text-red-700 mt-1"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t pt-3">
            <p className="font-bold text-right text-lg sm:text-xl">
              Tổng: {total.toLocaleString()}₫
            </p>
            <button
              onClick={() => setCheckoutOpen(true)}
              disabled={cart.length === 0}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 sm:py-3 rounded-lg mt-2 font-bold text-sm sm:text-base"
            >
              Thanh toán
            </button>
          </div>
        </div>
      </div>

      {/* Modal thanh toán */}
      {checkoutOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-3">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl p-4 sm:p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-green-600">Thông tin thanh toán</h2>

            <label className="block mb-2 font-medium text-sm">Chi nhánh</label>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="w-full border rounded-lg p-2 sm:p-3 mb-3 text-sm sm:text-base"
            >
              <option value="">-- Chọn chi nhánh --</option>
              {branches.map(b => (
                <option key={b._id} value={b._id}>{b.name}</option>
              ))}
            </select>

            <input
              type="email"
              placeholder="Email khách hàng"
              value={customer.email}
              onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              className="w-full border rounded-lg p-2 sm:p-3 mb-2 text-sm sm:text-base"
            />
            <input
              type="text"
              placeholder="Tên khách hàng"
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              className="w-full border rounded-lg p-2 sm:p-3 mb-2 text-sm sm:text-base"
            />

            <label className="block mb-2 font-medium text-sm">Phương thức thanh toán</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border rounded-lg p-2 sm:p-3 mb-3 text-sm sm:text-base"
            >
              <option value="cash">Tiền mặt</option>
              <option value="momo">Momo</option>
            </select>

            {paymentMethod === "cash" && (
              <>
                <input
                  type="number"
                  placeholder="Tiền khách đưa"
                  value={cash}
                  onChange={(e) => handleCashChange(e.target.value)}
                  className="w-full border rounded-lg p-2 sm:p-3 mb-2 text-sm sm:text-base"
                />
                <p className="text-right font-semibold text-gray-700 text-sm sm:text-base">
                  Tiền thừa: <span className="text-green-600">{change.toLocaleString()}₫</span>
                </p>
              </>
            )}

            <div className="mt-5 flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={() => setCheckoutOpen(false)}
                className="flex-1 border rounded-lg py-2 sm:py-3 font-bold hover:bg-gray-100 text-sm sm:text-base"
              >
                Hủy
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 sm:py-3 rounded-lg font-bold text-sm sm:text-base"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
