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
export const TrangChuImages2 = [
  "https://s3-hcmc02.higiocloud.vn/images/2025/09/867x400-20250925122319.png",
  "https://cdnv2.tgdd.vn/bhx-static/bhx/5185/trang-cate-pc-2_202507070959119347.jpg",
  "https://cdnv2.tgdd.vn/bhx-static/bhx/5185/trang-cate-pc-1_202507100918255110.jpg",
  "https://s3-hcmc02.higiocloud.vn/images/2025/10/homepage_867x400-20251008021420.jpg",
];
export const danhmuc = [
  { name: "Máy giặt", img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/0a/b9/0ab938f5b5b2993d568351bceb721407.png", slug: "may-giat" },
  { name: "Tivi", img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/64/d1/64d11a09c75ea322dbc547739886e1d5.png", slug: "tivi" },
  { name: "Tủ lạnh", img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/64/85/6485154d19085e781f44d057f1c63c71.png", slug: "tu-lanh" },
  { name: "Nồi chiên", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/a7/22/a7228261dc5f50181285c1358574c4e1.png", slug: "noi-chien" },
  { name: "Máy lọc nước", img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/ff/40/ff40b05375a001ea1f246cfd81fcbd12.png", slug: "may-loc-nuoc" },
  { name: "Hút bụi", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/ad/d4/add43c28ca2de72ffdef6c59b19bf7a7.png", slug: "hut-bui" },
  { name: "Máy lọc không khí", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/04/2e/042e6d1427540a418b516a9576e79b20.png", slug: "may-loc-khong-khi" },
  { name: "Sức khoẻ & làm đẹp", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/f1/d1/f1d12948bb2b74c2175f2eb29449f477.png", slug: "suc-khoe-lam-dep" },
  { name: "Máy lạnh", img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/48/a6/48a6bd2b6d7ad2712eb93772b3578deb.png", slug: "may-lanh" },
  { name: "Gia dụng", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/8c/1b/8c1b71a6a8fc062456825e6483b26e6b.png", slug: "gia-dung" },
  { name: "Máy sấy", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/0c/c3/0cc360b738e93b746af289ba67029e57.png", slug: "may-say" },
  { name: "Máy nước nóng", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/e5/94/e594135d5eed6cc128fe2a9c62154ad9.png", slug: "may-nuoc-nong" },
  { name: "Nồi cơm điện", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/2a/8c/2a8ca60d0f63068060068e3884032499.png", slug: "noi-com-dien" },
  { name: "Tủ đông/mát", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/5f/fc/5ffc124606fecac8c77bceb28b9c5c05.png", slug: "tu-dong-mat" },
  { name: "Bếp từ", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/44/0a/440ad5a5abd2b19e2d7ec9c3cf5cb707.png", slug: "bep-tu" },
  { name: "Tất cả danh mục", img: "https://cdnv2.tgdd.vn/mwg-static/dmx/Common/9c/c7/9cc7b36387641fc1bdde6bb3909e4b07.png", slug: "tat-ca" },
];