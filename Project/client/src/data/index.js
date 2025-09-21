import {
  Home,
  Package,
  Tag,
  Truck,
  Boxes,
  ShoppingCart,
  Users,
  FilePlus,
  Percent,
  UserCog,
  Store,
  BarChart2,
  Settings,
} from "lucide-react";
import { FiBox, FiFileText, FiHome, FiShoppingCart, FiTruck, FiUser } from "react-icons/fi";


export const weekDaysLabel = [
"Thứ 2",
"Thứ 3",
"Thứ 4",
"Thứ 5",
"Thứ 6",
"Thứ 7",
"Chủ nhật",
];
export   const scheduleData = {
morning: {
    0: {
    type: "study",
    subject: "Lập trình Web",
    class: "CNTT01",
    period: "Tiết 1-3",
    room: "A101",
    teacher: "Nguyễn Văn B",
    },
    2: {
    type: "exam",
    subject: "Toán rời rạc",
    class: "CNTT02",
    period: "Tiết 1-3",
    room: "Phòng A1",
    teacher: "Trần Văn C",
    },
},
afternoon: {
    1: {
    type: "study",
    subject: "Cơ sở dữ liệu",
    class: "CNTT01",
    period: "Tiết 4-6",
    room: "B202",
    teacher: "Lê Thị D",
    },
    4: {
    type: "study",
    subject: "Mạng máy tính",
    class: "CNTT03",
    period: "Tiết 4-6",
    room: "C303",
    teacher: "Phạm Văn E",
    },
},
};

export   const menuManager = [
    { path: "/manager-dashboard", label: "Trang chủ" },
    { path: "/manager-dashboard/thong-tin", label: "Thông tin chung" },
    { path: "/manager-dashboard/hoc-tap", label: "Học tập" },
    { path: "/manager-dashboard/hoc-phi", label: "Học phí" },
    { path: "/manager-dashboard/dang-ky-hoc-phan", label: "Đăng ký học phần" },
  ];

export const menuStaff = [
  { path: "/staff-dashboard", label: "Trang chủ", icon: FiHome },
  { path: "/staff-dashboard/sales", label: "Bán hàng trực tiếp", icon: FiShoppingCart },
  { path: "/staff-dashboard/inventory", label: "Tồn kho quầy", icon: FiBox },
  { path: "/staff-dashboard/receive-stock", label: "Nhập hàng từ kho", icon: FiTruck },
  { path: "/staff-dashboard/invoices", label: "Hóa đơn bán hàng", icon: FiFileText },
  { path: "/staff-dashboard/profile", label: "Thông tin cá nhân", icon: FiUser },
];
export const menuAdmin = [
  // Trang chủ
  { path: "/admin-dashboard", label: "Trang chủ", icon: Home },

  // Quản lý sản phẩm
  { path: "/admin-dashboard/products", label: "Quản lý sản phẩm", icon: Package },
  { path: "/admin-dashboard/categories", label: "Quản lý danh mục", icon: Tag },
  { path: "/admin-dashboard/suppliers", label: "Quản lý nhà cung cấp", icon: Truck },
  { path: "/admin-dashboard/warehouses", label: "Quản lý kho hàng", icon: Boxes },
  { path: "/admin-dashboard/inventories", label: "Quản lý tồn kho", icon: Boxes },
  { path: "/admin-dashboard/purchase-orders", label: "Quản lý nhập hàng", icon: FilePlus },

  // Quản lý bán hàng
  { path: "/admin-dashboard/orders", label: "Quản lý đơn hàng", icon: ShoppingCart },
  { path: "/admin-dashboard/customers", label: "Quản lý khách hàng", icon: Users },
  // { path: "/admin-dashboard/promotions", label: "Quản lý khuyến mãi", icon: Percent }, 

  // Quản lý nhân sự & chi nhánh
  { path: "/admin-dashboard/employees", label: "Quản lý nhân viên", icon: UserCog },
  { path: "/admin-dashboard/branches", label: "Quản lý chi nhánh", icon: Store },

  // Báo cáo & cài đặt
  { path: "/admin-dashboard/reports", label: "Báo cáo thống kê", icon: BarChart2 },
  // { path: "/admin-dashboard/settings", label: "Cài đặt hệ thống", icon: Settings },
];