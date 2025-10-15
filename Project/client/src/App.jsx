import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'
import Contact from './pages/Contact'
import About from './pages/About'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import AdminLayoutDashboard from './components/admin/AdminLayoutDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import LoginAdmin from './pages/admin/LoginAdmin'
import BranchList from './pages/admin/BranchList'
import BranchForm from './pages/admin/BranchForm'
import Profile from './pages/admin/Profile'
import ProductList from './pages/admin/ProductList'
import EditProduct from './pages/admin/EditProduct'
import AddProduct from './pages/admin/AddProduct'
import CategoryList from './pages/admin/CategoryList'
import AddCategory from './pages/admin/AddCategory'
import SupplierList from './pages/admin/SupplierList'
import AddSupplier from './pages/admin/AddSupplier'
import EditSupplier from './pages/admin/EditSupplier'
import WarehouseList from './pages/admin/WarehouseList'
import AddWarehouse from './pages/admin/AddWarehouse'
import EditWarehouse from './pages/admin/EditWarehouse'
import { useUser } from '@clerk/clerk-react';
import SyncCustomer from './components/SyncCustomer'
import CustomerList from './pages/admin/CustomerList'
import AddCustomer from './pages/admin/AddCustomer'
import EditCustomer from './pages/admin/EditCustomer'
import EmployeeList from './pages/admin/EmployeeList'
import AddEmployee from './pages/admin/AddEmployee'
import EditEmployee from './pages/admin/EditEmployee'
import OrderDetail from './pages/admin/OrderDetail'
import OrderList from './pages/admin/OrderList'
import ReportDashboard from './pages/admin/ReportDashboard'
import MainLayout from './components/MainLayout'
import EditCategory from './pages/admin/EditCategory'
import InventoryList from './pages/admin/InventoryList'
import AddInventory from './pages/admin/AddInventory'
import EditInventory from './pages/admin/EditInventory'
import { Toaster } from 'react-hot-toast';
import StaffLayout from './components/staff/StaffLayout'
import StaffLayoutDashboard from './components/staff/StaffLayoutDashboard'
import StaffDashboard from './pages/staff/StaffDashboard'
import SalesPage from './pages/staff/SalesPage'
import SalesInventoryPage from './pages/staff/SalesInventoryPage'
import ImportPage from './pages/staff/ImportPage'
import InvoiceList from './pages/staff/InvoiceList'
import InvoiceDetail from './pages/staff/InvoiceDetail'
import PurchaseOrdersPage from './pages/admin/PurchaseOrdersPage'
import CartPage from './pages/auth/CartPage'
import ProductDetail from './pages/auth/ProductDetail'
import PromotionPage from './pages/auth/PromotionPage'
import CategoryPage from './pages/auth/CategryPage'
import OrderHistory from './pages/auth/OrderHistory'
import CheckoutPage from './pages/auth/CheckoutPage'
import PaymentSuccess from './pages/auth/PaymentSuccess'

function App() {
  const { user } = useUser();
  return (
    <>
    <div className="h-screen">
      {user && <SyncCustomer />}
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/gioi-thieu" element={<About/>} />
          <Route path="/lien-he" element={<Contact/>} />
          <Route path="/san-pham/:id" element={<ProductDetail/>} />
          <Route path="/gio-hang" element={<CartPage/>} />
          <Route path="/khuyen-mai" element={<PromotionPage/>} />
          <Route path="/danh-muc/:slug" element={<CategoryPage/>} />
          <Route path="/lich-su-dat-hang" element={<OrderHistory/>} />
          <Route path="/thanh-toan" element={<CheckoutPage/>} />
          <Route path="/thanh-toan-thanh-cong" element={<PaymentSuccess/>} />
          <Route path="*" element={<NotFound />} />
        </Route>
     
     
        <Route path="/manager-login" element={<LoginAdmin />} />
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin-dashboard" element={<AdminLayoutDashboard />}>
              <Route index element={<AdminDashboard />} />

              <Route path="profile" element={<Profile />} />
              {/* chi nhánh */}
              <Route path="branches" element={<BranchList />} />
              <Route path="branches/add" element={<BranchForm />} />
              <Route path="branches/:id" element={<BranchForm />} />
              {/* sản phẩm */}
              <Route path="products" element={<ProductList />} />
              <Route path="products/add" element={<AddProduct />} />
              <Route path="products/:id" element={<EditProduct/>} />
              {/* danh mục */}
              <Route path="categories" element={<CategoryList/>} />
              <Route path="categories/add" element={<AddCategory/>} />
              <Route path="categories/:id" element={<EditCategory/>} />
              {/* nhà cung cấp */}
              <Route path="suppliers" element={<SupplierList/>} />
              <Route path="suppliers/add" element={<AddSupplier/>} />
              <Route path="suppliers/:id" element={<EditSupplier/>} />
              {/* đơn nhập hàng */}
              <Route path="purchase-orders" element={<PurchaseOrdersPage/>} />

              {/* kho hàng */}
              <Route path="warehouses" element={<WarehouseList/>} />
              <Route path="warehouses/add" element={<AddWarehouse/>} />
              <Route path="warehouses/:id" element={<EditWarehouse/>} />
              {/* tồn kho */}
              <Route path="inventories" element={<InventoryList/>} />
              <Route path="inventories/add" element={<AddInventory/>} />
              <Route path="inventories/:id" element={<EditInventory/>} />
              {/* khách hàng */}
              <Route path="customers" element={<CustomerList />} />
              <Route path="customers/add" element={<AddCustomer />} />
              <Route path="customers/:id" element={<EditCustomer />} />
              {/* nhân viên */}
              <Route path="employees" element={<EmployeeList />} />
              <Route path="employees/add" element={<AddEmployee />} />
              <Route path="employees/:id" element={<EditEmployee />} />
              {/* đặt hàng */}
              <Route path="orders" element={<OrderList />} />
              <Route path="orders/:id" element={<OrderDetail />} />
              {/* thống kê */}
              <Route path="reports" element={<ReportDashboard />} />
            </Route>
          </Route>
        </Route>
        
        <Route element={<ProtectedRoute allowedRoles={["staff"]}/>} >
           <Route element={<StaffLayout />}>
           <Route path="/staff-dashboard" element={<StaffLayoutDashboard />}>
              <Route index element={<StaffDashboard />} />
              <Route path="profile" element={<Profile />} />
              <Route path="sales" element={<SalesPage />} />
              <Route path="inventory" element={<SalesInventoryPage />} />
              <Route path="receive-stock" element={<ImportPage />} />
              <Route path="invoices" element={<InvoiceList />} />
              <Route path="invoices/:id" element={<InvoiceDetail />} />
           </Route>
           </Route>
        </Route>
      </Routes>
      
    </div>
     <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '8px',
            background: '#333',
            color: '#fff',
            padding: '12px 16px',
          },
        }}
      />
    </>
  )
}

export default App
