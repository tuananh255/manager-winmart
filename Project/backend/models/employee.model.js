const  mongoose = require("mongoose") ;
const  bcrypt = require("bcrypt") ;

const employeeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String },
    password: { type: String, required: true }, // thêm mật khẩu
    role: {
      type: String,
      enum: ["admin", "manager", "cashier", "staff"],
      default: "staff",
    },
    branch: { type: mongoose.Schema.Types.ObjectId, ref: "Branch" },
    shifts: [
      {
        date: { type: Date },
        startTime: { type: String },
        endTime: { type: String },
      },
    ],
  },
  { timestamps: true }
);

// Hash password trước khi lưu
employeeSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Hàm so sánh mật khẩu
employeeSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports =  mongoose.model("Employee", employeeSchema);
