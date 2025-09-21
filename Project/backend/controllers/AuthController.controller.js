const Employee = require("../models/employee.model.js");
const Branch = require("../models/branch.model.js");
const Customer = require("../models/customer.model.js");
const jwt =require("jsonwebtoken");
// Đăng ký nhân viên
 const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, password, role, branch,shifts } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Vui lòng nhập đủ thông tin!" });
    }

    // Kiểm tra email đã tồn tại
    const existing = await Employee.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email đã tồn tại!" });
    }

    const newEmployee = new Employee({
      name,
      email,
      phone,
      password,
      role,
      branch,
      shifts
    });

    await newEmployee.save();

    res.status(201).json({
      message: "Tạo nhân viên thành công!",
      employee: {
        id: newEmployee._id,
        name: newEmployee.name,
        email: newEmployee.email,
        role: newEmployee.role,
        phone: newEmployee.phone,
        branch: newEmployee.branch,
      },
    });
  } catch (err) {
    console.error("Error createEmployee:", err);
    res.status(500).json({ message: "Lỗi server khi tạo nhân viên!" });
  }
};

// Đăng nhập nhân viên
 const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập email và mật khẩu!" });
    }

    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(400).json({ message: "Nhân viên không tồn tại!" });
    }

    const isMatch = await employee.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu không chính xác!" });
    }

    // Tạo token
    const token = jwt.sign(
      { id: employee._id, role: employee.role },
      process.env.JWT_SECRET || "mysecretkey",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Đăng nhập thành công!",
      token,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        phone: employee.phone,
        branch: employee.branch,
      },
    });
  } catch (err) {
    console.error("Error loginEmployee:", err);
    res.status(500).json({ message: "Lỗi server khi đăng nhập!" });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    // populate branch nếu có
    const employee = await Employee.findById(id).populate("branch", "name address phone");
    if (!employee) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên!" });
    }

    res.status(200).json(employee);
  } catch (err) {
    console.error("Error getEmployeeById:", err);
    res.status(500).json({ message: "Lỗi server khi lấy thông tin nhân viên!" });
  }
};


// Sync hoặc tạo mới khách hàng từ Clerk
const syncCustomer = async (req, res) => {
  try {
    const { clerkId, name, email, phone, address } = req.body;

    if (!clerkId) return res.status(400).json({ message: "clerkId required" });

    // Kiểm tra khách đã tồn tại chưa
    let customer = await Customer.findOne({ clerkId });

    if (!customer) {
      // Tạo mới nếu chưa có
      customer = new Customer({ clerkId, name, email, phone, address });
      await customer.save();
    } else {
      // Update thông tin nếu có thay đổi
      customer.name = name || customer.name;
      customer.email = email || customer.email;
      customer.phone = phone || customer.phone;
      customer.address = address || customer.address;
      await customer.save();
    }

    res.status(200).json({ message: "Customer synced", customer });
  } catch (err) {
    console.error("Error syncing customer:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  loginEmployee,createEmployee,getEmployeeById,syncCustomer
}