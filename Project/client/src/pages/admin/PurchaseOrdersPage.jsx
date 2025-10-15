// import { useEffect, useState } from "react";
// import axios from "axios";
// import PurchaseOrdersTable from "../../components/admin/PurchaseOrdersTable";
// import PurchaseOrderForm from "../../components/admin/PurchaseOrderForm";

// export default function PurchaseOrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editingOrder, setEditingOrder] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/purchase-orders");
//       setOrders(res.data);
//     } catch (error) {
//       console.error("Lỗi lấy danh sách đơn nhập:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Bạn có chắc muốn xóa đơn nhập này?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/purchase-orders/${id}`);
//       fetchOrders();
//     } catch (err) {
//       console.error("Lỗi xóa đơn nhập:", err);
//     }
//   };

//   const handleEdit = (order) => {
//     setEditingOrder(order);
//     setShowForm(true);
//   };

//   const handleAdd = () => {
//     setEditingOrder(null);
//     setShowForm(true);
//   };

//   const handleFormSubmit = async (formData) => {
//     try {
//       if (editingOrder) {
//         await axios.put(
//           `http://localhost:5000/api/purchase-orders/${editingOrder._id}`,
//           formData
//         );
//       } else {
//         await axios.post("http://localhost:5000/api/purchase-orders", formData);
//       }
//       setShowForm(false);
//       fetchOrders();
//     } catch (err) {
//       console.error("Lỗi lưu đơn nhập:", err);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Quản lý đơn nhập hàng</h1>

//       {showForm ? (
//         <PurchaseOrderForm
//           initialData={editingOrder}
//           onSubmit={handleFormSubmit}
//           onCancel={() => setShowForm(false)}
//         />
//       ) : (
//         <>
//           <button
//             className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//             onClick={handleAdd}
//           >
//             + Thêm đơn nhập
//           </button>

//           <PurchaseOrdersTable
//             orders={orders}
//             loading={loading}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//           />
//         </>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import axios from "axios";
import PurchaseOrdersTable from "../../components/admin/PurchaseOrdersTable";
import PurchaseOrderForm from "../../components/admin/PurchaseOrderForm";

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingOrder, setEditingOrder] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/purchase-orders");
      setOrders(res.data);
    } catch (error) {
      console.error("Lỗi lấy danh sách đơn nhập:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa đơn nhập này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/purchase-orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.error("Lỗi xóa đơn nhập:", err);
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingOrder(null);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingOrder) {
        await axios.put(
          `http://localhost:5000/api/purchase-orders/${editingOrder._id}`,
          formData
        );
      } else {
        await axios.post("http://localhost:5000/api/purchase-orders", formData);
      }
      setShowForm(false);
      fetchOrders();
    } catch (err) {
      console.error("Lỗi lưu đơn nhập:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Quản lý đơn nhập hàng</h1>

      {showForm ? (
        <PurchaseOrderForm
          initialData={editingOrder}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <>
          <button
            className="mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={handleAdd}
          >
            + Thêm đơn nhập
          </button>

          <PurchaseOrdersTable
            orders={orders}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </>
      )}
    </div>
  );
}
