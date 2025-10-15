import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // 🔄 Mỗi khi cart thay đổi → lưu lại localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ➕ Thêm sản phẩm vào giỏ
  const addToCart = (product, quantity = 1) => {
    const qty = parseInt(quantity, 10); // ép kiểu về số

    setCart((prev) => {
      const existing = prev.find((item) => item._id === product._id);

      if (existing) {
        // Nếu có rồi → cộng thêm số lượng mới
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        // Nếu chưa có → thêm mới với số lượng đã chọn
        return [...prev, { ...product, quantity: qty }];
      }
    });
    toast.success(`Đã thêm ${quantity} sản phẩm "${product.name}" vào giỏ hàng!`);
  };

  // ❌ Xóa sản phẩm
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
    toast.success("Xoá sản phẩm thành công !")
  };

  // 🧮 Cập nhật số lượng (ví dụ từ trang giỏ hàng)
  const updateQty = (id, qty) => {
    const newQty = parseInt(qty, 10);
    if (newQty < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  // 🧹 Xóa toàn bộ giỏ
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
