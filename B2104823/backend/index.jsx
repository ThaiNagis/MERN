





// ******************


const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const Stripe = require("stripe");

const app = express();
const PORT = process.env.PORT || 8080;
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Middleware xử lý lỗi toàn cục
app.use((err, req, res, next) => {
  console.error("Global error handler:", err.stack);
  res.status(500).json({ message: "Lỗi server nội bộ", success: false });
});

// MongoDB connection
mongoose.set("strictQuery", false);
mongoose
  .connect(process.env.MONGOOSE_URL)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// User Schema
// const userSchema = new mongoose.Schema({
//   firstName: String,
//   lastName: String,
//   email: { type: String, unique: true },
//   password: String,
//   confirmPassword: String,
//   image: String,
//   role: { type: String, enum: ["customer", "shipper", "admin"], default: "customer" }, // Thêm vai trò
//   addresses: [{ street: String, city: String, state: String, zip: String, phone: String }],
//   defaultAddressIndex: { type: Number, default: -1 },
//   orders: [{
//     _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
//     items: [{ name: String, qty: Number, price: Number }],
//     totalPrice: Number,
//     status: { 
//       type: String, 
//       enum: ["Đang xử lý", "Đã xác nhận", "Đã lấy hàng", "Đã giao", "Đã nhận", "Đã hủy"], 
//       default: "Đang xử lý" 
//     },
//     createdAt: { type: Date, default: Date.now },
//     shippingAddress: { street: String, city: String, state: String, zip: String, phone: String },
//     shipper: { type: mongoose.Schema.Types.ObjectId, ref: "user", default: null }, // Shipper được phân công
//   }],
// });

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: String,
  confirmPassword: String,
  image: String,
  role: { type: String, enum: ["customer", "shipper", "admin"], default: "customer" },
  addresses: [{ street: String, city: String, state: String, zip: String, phone: String }],
  defaultAddressIndex: { type: Number, default: -1 },
  orders: [{
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true },
    items: [{ name: String, qty: Number, price: Number }],
    totalPrice: Number,
    status: { 
      type: String, 
      enum: ["Đang xử lý", "Đã xác nhận", "Đã lấy hàng", "Đã giao", "Đã nhận", "Đã hủy"], 
      default: "Đang xử lý" 
    },
    createdAt: { type: Date, default: Date.now },
    shippingAddress: { street: String, city: String, state: String, zip: String, phone: String },
    shipper: { type: mongoose.Schema.Types.ObjectId, ref: "user", default: null },
    paymentStatus: { 
      type: String, 
      enum: ["Đã thanh toán", "Chưa thanh toán"], 
      default: "Chưa thanh toán" // Thêm mặc định
    }, // Thêm trường paymentStatus
  }],
});
const User = mongoose.model("user", userSchema);

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  image: String,
  price: { type: Number, required: true },
  description: String,
});
const Product = mongoose.model("product", productSchema);

// Feedback Schema
const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
});
const Feedback = mongoose.model("feedback", feedbackSchema);


// Routes
app.get("/", (req, res) => {
  res.send("🚀 Server is running");
});

// Auth routes
app.post("/signup", async (req, res) => {
  try {
    const { email, role } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({ message: "Email đã được đăng ký", alert: false });
    }
    const newUser = new User({ ...req.body, role: role || "customer" }); // Mặc định là customer
    await newUser.save();
    res.status(201).json({ message: "Đăng ký thành công", alert: true });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Lỗi khi đăng ký", alert: false });
  }
});

app.post("/login", async (req, res) => {
  console.log("Login request body:", req.body);
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Email không tồn tại", alert: false });
    }
    if (password !== user.password) {
      return res.status(401).json({ message: "Sai mật khẩu", alert: false });
    }
    const userData = {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      image: user.image,
      role: user.role, // Trả về vai trò
      addresses: user.addresses,
      defaultAddressIndex: user.defaultAddressIndex,
    };
    res.status(200).json({ message: "Đăng nhập thành công", alert: true, data: userData });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Lỗi server", alert: false });
  }
});

// Product routes
app.get("/product", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    console.error("Get products error:", err);
    res.status(500).json({ message: "Không thể lấy sản phẩm", error: err });
  }
});

app.put("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (typeof updateData.price === "string") {
      updateData.price = Number(updateData.price);
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true, //tra ve tai lieu da duoc
      runValidators: true,// kiem tra kieu du lieu truoc khi cap nhat
    });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại." });
    }

    res.status(200).json({ message: "Cập nhật sản phẩm thành công!", data: updatedProduct });
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Lỗi server khi cập nhật sản phẩm." });
  }
});

app.delete("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "Xóa sản phẩm thành công!" });
  } catch (err) {
    console.error("Delete product error:", err);
    res.status(500).json({ message: "Lỗi khi xóa sản phẩm" });
  }
});

app.post("/uploadProduct", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json({ message: "Thêm sản phẩm thành công", data: savedProduct });
  } catch (err) {
    console.error("Upload product error:", err);
    res.status(500).json({ message: "Lỗi server", error: err });
  }
});

app.get("/product/search", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: "Thiếu từ khóa tìm kiếm" });
    }
    const products = await Product.find({  // i la tuy chon khong phan biet hoa thuonggg
      name: { $regex: q, $options: "i" },
    });
    res.status(200).json({ success: true, data: products });
  } catch (err) {
    console.error("Search products error:", err);
    res.status(500).json({ success: false, message: "Lỗi khi tìm kiếm", error: err });
  }
});

// Endpoint lấy danh sách shipper
app.get("/shippers", async (req, res) => {
  try {
    const shippers = await User.find({ role: "shipper" }).select("firstName lastName _id");
    res.status(200).json({ success: true, shippers });
  } catch (err) {
    console.error("Get shippers error:", err);
    res.status(500).json({ success: false, message: "Lỗi khi lấy danh sách shipper" });
  }
});

// Endpoint lấy đơn hàng của người dùng
app.get("/user/orders/:userId", async (req,res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    let orders = user.orders;
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Get orders error:", err);
    res.status(500).json({ message: "Lỗi khi tải đơn hàng", success: false });
  }
});

// Endpoint lấy đơn hàng của shipper
// app.get("/shipper/orders/:shipperId", async (req, res) => {
//   try {
//     const { shipperId } = req.params;
//     const shipper = await User.findById(shipperId);
//     if (!shipper || shipper.role !== "shipper") {
//       return res.status(404).json({ message: "Shipper không tồn tại", success: false });
//     }
//     const users = await User.find({ "orders.shipper": shipperId });
//     const orders = users.flatMap(user => user.orders.filter(order => order.shipper && order.shipper.toString() === shipperId));
//     res.status(200).json({ success: true, orders });
//   } catch (err) {
//     console.error("Get shipper orders error:", err);
//     res.status(500).json({ message: "Lỗi khi tải đơn hàng của shipper", success: false });
//   }
// });
app.get("/shipper/orders/:shipperId", async (req, res) => {
  try {
    const { shipperId } = req.params;
    const shipper = await User.findById(shipperId);
    if (!shipper || shipper.role !== "shipper") {
      return res.status(404).json({ message: "Shipper không tồn tại", success: false });
    }
    const users = await User.find({ "orders.shipper": shipperId });
    const orders = users.flatMap(user =>
      user.orders
        .filter(order => order.shipper && order.shipper.toString() === shipperId)
        .map(order => ({
          ...order._doc,
          customer: { _id: user._id, firstName: user.firstName, lastName: user.lastName },
        }))
    );
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Get shipper orders error:", err);
    res.status(500).json({ message: "Lỗi khi tải đơn hàng của shipper", success: false });
  }
});

// Endpoint lấy tất cả đơn hàng (cho Admin)
//Dùng flatMap để gộp tất cả các mảng đơn hàng từ từng user thành một danh sách đơn hàng duy nhất.
//
app.get("/admin/orders", async (req, res) => {
  try {
    const users = await User.find({}).populate("orders.shipper", "firstName lastName");
    //Phương thức của Mongoose để populate (nạp dữ liệu tham chiếu) cho trường shipper trong mỗi subdocument order của mảng orders.
    const orders = users.flatMap(user => user.orders.map(order => ({
      ...order._doc,
      customer: { _id: user._id, firstName: user.firstName, lastName: user.lastName },
    })));
    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error("Get all orders error:", err);
    res.status(500).json({ message: "Lỗi khi tải tất cả đơn hàng", success: false });
  }
});

// Endpoint quản lý địa chỉ
app.post("/user/address", async (req, res) => {
  try {
    console.log("Add address request:", req.body);
    const { userId, address } = req.body;
    if (!userId || !address) {
      return res.status(400).json({ message: "Thiếu userId hoặc địa chỉ", success: false });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    if (!address.street || !address.city || !address.state || !address.zip || !address.phone) {
      return res.status(400).json({ message: "Địa chỉ không đầy đủ", success: false });
    }
    user.addresses.push(address); //thêm địa chỉ mới vào mãng address
    if (user.addresses.length === 1) { // nếu đây là địa chỉ đầu tiên
      user.defaultAddressIndex = 0;
    }
    await user.save(); //lưu thay đổi vào mongo
    res.status(201).json({ message: "Thêm địa chỉ thành công", success: true }); //201 trạng thái tạo
  } catch (err) {
    console.error("Add address error:", err);
    res.status(500).json({ message: "Lỗi khi thêm địa chỉ", success: false });
  }
});

app.put("/user/address/:userId", async (req, res) => {
  try {
    console.log("Update address request:", req.body);
    const { userId } = req.params; //lấy userId từ tham số URL
    const { address, index } = req.body;
    if (!address || index === undefined) {
      return res.status(400).json({ message: "Thiếu địa chỉ hoặc chỉ số", success: false });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    if (index >= 0 && index < user.addresses.length) {
      user.addresses[index] = address;
      await user.save();
      res.status(200).json({ message: "Cập nhật địa chỉ thành công", success: true });
    } else {
      return res.status(400).json({ message: "Chỉ số địa chỉ không hợp lệ", success: false });
    }
  } catch (err) {
    console.error("Update address error:", err);
    res.status(500).json({ message: "Lỗi khi cập nhật địa chỉ", success: false });
  }
});

app.delete("/user/address/:userId", async (req, res) => {
  try {
    console.log("Delete address request:", req.body);
    const { userId } = req.params;
    const { index } = req.body;
    if (index === undefined) {
      return res.status(400).json({ message: "Thiếu chỉ số địa chỉ", success: false });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    if (index >= 0 && index < user.addresses.length) {
      user.addresses.splice(index, 1); // xóa 1 phần tử tại vị trí index
      if (user.defaultAddressIndex === index) { //Kiểm tra xem địa chỉ bị xóa có phải là địa chỉ mặc định không.
        user.defaultAddressIndex = user.addresses.length > 0 ? 0 : -1;
      } else if (user.defaultAddressIndex > index) { //Kiểm tra xem defaultAddressIndex có lớn hơn index của địa chỉ bị xóa không.
        user.defaultAddressIndex -= 1;
      }
      await user.save();
      res.status(200).json({ message: "Xóa địa chỉ thành công", success: true });
    } else {
      return res.status(400).json({ message: "Chỉ số địa chỉ không hợp lệ", success: false });
    }
  } catch (err) {
    console.error("Delete address error:", err);
    res.status(500).json({ message: "Lỗi khi xóa địa chỉ", success: false });
  }
});

app.put("/user/set-default-address/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { index } = req.body;
    if (index === undefined) {
      return res.status(400).json({ message: "Thiếu chỉ số địa chỉ", success: false });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    if (index >= 0 && index < user.addresses.length) {
      user.defaultAddressIndex = index;
      await user.save();
      res.status(200).json({ message: "Đặt địa chỉ mặc định thành công", success: true });
    } else {
      return res.status(400).json({ message: "Chỉ số địa chỉ không hợp lệ", success: false });
    }
  } catch (err) {
    console.error("Set default address error:", err);
    res.status(500).json({ message: "Lỗi khi đặt địa chỉ mặc định", success: false });
  }
});




app.post("/checkout-payment", async (req, res) => {
  try {
    const { items, userEmail, selectedAddress } = req.body;
    if (!userEmail) {
      return res.status(400).json({ error: "Thiếu email người dùng" });
    }
    if (!selectedAddress) {
      return res.status(400).json({ error: "Thiếu địa chỉ giao hàng" });
    }
    const totalPrice = items.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const session = await stripe.checkout.sessions.create({
      submit_type: "pay", //Chỉ định rằng đây là hành động thanh toán
      mode: "payment", //hế độ thanh toán một lần
      payment_method_types: ["card"],
      billing_address_collection: "auto", //Tự động thu thập địa chỉ thanh toán từ người dùng (nếu cần).
      shipping_options: [{ shipping_rate: "shr_1R0kEY6HN1NEpeZxlOE9ZNLQ" }],
      line_items: items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.name },
          unit_amount: item.price * 100000,
        },
        adjustable_quantity: { enabled: true, minimum: 1 },
        quantity: item.qty,
      })),
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    });

    if (session.id) {
      const user = await User.findOne({ email: userEmail });
      if (user) {
        const newOrder = {
          _id: new mongoose.Types.ObjectId(),
          items: items.map(item => ({
            name: item.name,
            qty: item.qty,
            price: item.price,
          })),
          totalPrice: totalPrice,
          status: "Đang xử lý",
          createdAt: new Date(),
          shippingAddress: selectedAddress,
          paymentStatus: "Đã thanh toán", // Thêm trường paymentStatus
        };
        user.orders.push(newOrder);
        await user.save();
      } else {
        return res.status(404).json({ error: "Không tìm thấy người dùng với email này" });
      }
    }

    res.status(200).json({
      sessionId: session.id,
      order: {
        items,
        totalPrice,
        status: "Đang xử lý",
        shippingAddress: selectedAddress,
        paymentStatus: "Đã thanh toán", // Trả về paymentStatus
      }
    });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
});

app.post("/checkout-cod", async (req, res) => {
  try {
    const { items, userEmail, selectedAddress } = req.body;
    if (!userEmail) {
      return res.status(400).json({ error: "Thiếu email người dùng" });
    }
    if (!selectedAddress) {
      return res.status(400).json({ error: "Thiếu địa chỉ giao hàng" });
    }

    const totalPrice = items.reduce((acc, item) => acc + (item.price * item.qty), 0);

    const user = await User.findOne({ email: userEmail });
    if (!user) {
      return res.status(404).json({ error: "Không tìm thấy người dùng với email này" });
    }

    const newOrder = {
      _id: new mongoose.Types.ObjectId(),
      items: items.map(item => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
      })),
      totalPrice: totalPrice,
      status: "Đang xử lý",
      createdAt: new Date(),
      shippingAddress: selectedAddress,
      paymentStatus: "Chưa thanh toán", // Thêm trường paymentStatus
    };

    user.orders.push(newOrder);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Đặt hàng thành công! Bạn sẽ thanh toán khi nhận hàng.",
      order: newOrder,
    });
  } catch (err) {
    console.error("Checkout COD error:", err);
    res.status(500).json({ error: "Lỗi khi đặt hàng COD" });
  }
});

// Endpoint xác nhận đơn hàng (Admin)
app.put("/order/confirm/:userId/:orderId", async (req, res) => {
  try {
    const { userId, orderId } = req.params;
    const { shipperId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    const order = user.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
    }
    if (order.status !== "Đang xử lý") {
      return res.status(400).json({ message: "Đơn hàng không thể xác nhận", success: false });
    }
    order.status = "Đã xác nhận";
    if (shipperId) {
      const shipper = await User.findById(shipperId);
      if (!shipper || shipper.role !== "shipper") {
        return res.status(404).json({ message: "Shipper không tồn tại", success: false });
      }
      order.shipper = shipperId;
    }
    await user.save();
    res.status(200).json({ message: "Xác nhận đơn hàng thành công", success: true });
  } catch (err) {
    console.error("Confirm order error:", err);
    res.status(500).json({ message: "Lỗi khi xác nhận đơn hàng", success: false });
  }
});

// Endpoint shipper xác nhận đã lấy hàng
app.put("/order/pickup/:userId/:orderId", async (req, res) => {
  try {
    const { userId, orderId } = req.params;
    const { shipperId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    const order = user.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
    }
    if (order.status !== "Đã xác nhận" || order.shipper.toString() !== shipperId) {
      return res.status(400).json({ message: "Đơn hàng không thể lấy", success: false });
    }
    order.status = "Đã lấy hàng";
    await user.save();
    res.status(200).json({ message: "Xác nhận lấy hàng thành công", success: true });
  } catch (err) {
    console.error("Pickup order error:", err);
    res.status(500).json({ message: "Lỗi khi xác nhận lấy hàng", success: false });
  }
});

// Endpoint shipper xác nhận đã giao hàng
app.put("/order/delivered/:userId/:orderId", async (req, res) => {
  try {
    const { userId, orderId } = req.params;
    const { shipperId } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    const order = user.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
    }
    if (order.status !== "Đã lấy hàng" || order.shipper.toString() !== shipperId) {
      return res.status(400).json({ message: "Đơn hàng không thể giao", success: false });
    }
    order.status = "Đã giao";
    await user.save();
    res.status(200).json({ message: "Xác nhận giao hàng thành công", success: true });
  } catch (err) {
    console.error("Delivered order error:", err);
    res.status(500).json({ message: "Lỗi khi xác nhận giao hàng", success: false });
  }
});

// Endpoint khách hàng xác nhận đã nhận hàng
// app.put("/order/received/:userId/:orderId", async (req, res) => {
//   try {
//     const { userId, orderId } = req.params;
//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
//     }
//     const order = user.orders.id(orderId);
//     if (!order) {
//       return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
//     }
//     if (order.status !== "Đã giao") {
//       return res.status(400).json({ message: "Đơn hàng chưa được giao", success: false });
//     }
//     order.status = "Đã nhận";
//     await user.save();
//     res.status(200).json({ message: "Xác nhận nhận hàng thành công", success: true });
//   } catch (err) {
//     console.error("Received order error:", err);
//     res.status(500).json({ message: "Lỗi khi xác nhận nhận hàng", success: false });
//   }
// });

app.put("/order/received/:userId/:orderId", async (req, res) => {
  try {
    const { userId, orderId } = req.params;
    const user = await User.findById(userId);
    if (!user || user.role !== "customer") {
      return res.status(404).json({ message: "Khách hàng không tồn tại", success: false });
    }

    const order = user.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
    }

    if (order.status !== "Đã giao") {
      return res.status(400).json({ message: "Không thể xác nhận nhận hàng ở trạng thái này", success: false });
    }

    order.status = "Đã nhận";
    if (order.paymentStatus === "Chưa thanh toán") {
      order.paymentStatus = "Đã thanh toán"; // Cập nhật paymentStatus cho đơn hàng COD
    }
    await user.save();

    res.status(200).json({ success: true, message: "Xác nhận nhận hàng thành công" });
  } catch (err) {
    console.error("Received order error:", err);
    res.status(500).json({ message: "Lỗi khi xác nhận nhận hàng", success: false });
  }
});

// Endpoint hủy đơn hàng
app.put("/order/cancel/:userId/:orderId", async (req, res) => {
  try {
    const { userId, orderId } = req.params;
    const { role } = req.body;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Người dùng không tồn tại", success: false });
    }
    const order = user.orders.id(orderId);
    if (!order) {
      return res.status(404).json({ message: "Đơn hàng không tồn tại", success: false });
    }
    if (role === "customer" && order.status !== "Đang xử lý") {
      return res.status(400).json({ message: "Khách hàng chỉ có thể hủy đơn hàng đang xử lý", success: false });
    }
    if (role === "admin" && ["Đã giao", "Đã nhận"].includes(order.status)) {
      return res.status(400).json({ message: "Không thể hủy đơn hàng đã giao hoặc đã nhận", success: false });
    }
    order.status = "Đã hủy";
    await user.save();
    res.status(200).json({ message: "Hủy đơn hàng thành công", success: true });
  } catch (err) {
    console.error("Cancel order error:", err);
    res.status(500).json({ message: "Lỗi khi hủy đơn hàng", success: false });
  }
});




app.get("/admin/revenue-stats", async (req, res) => {
  try {
    const users = await User.find({}).populate("orders.shipper", "firstName lastName");
    const orders = users.flatMap(user =>
      user.orders
        .filter(order => order.status === "Đã nhận" && order.paymentStatus === "Đã thanh toán")
        .map(order => ({
          ...order._doc,
          customer: { _id: user._id, firstName: user.firstName, lastName: user.lastName },
        }))
    );

    // Tính doanh thu theo tháng
    const revenueByMonth = orders.reduce((acc, order) => { // Duyệt qua mãng orders để tính tổng danh thu theo tháng
      const date = new Date(order.createdAt);
      const monthYear = `${date.getMonth() + 1}-${date.getFullYear()}`; // Định dạng: MM-YYYY
      if (!acc[monthYear]) {
        acc[monthYear] = 0;
      }
      acc[monthYear] += order.totalPrice;
      return acc;
    }, {});

    const revenueDataByMonth = Object.keys(revenueByMonth).map(monthYear => ({
      month: monthYear,
      revenue: revenueByMonth[monthYear],
    }));

    // Tính doanh thu theo loại sản phẩm
    const revenueByCategory = {};
    for (const order of orders) {
      for (const item of order.items) {
        // Tìm thông tin sản phẩm để lấy category
        const product = await Product.findOne({ name: item.name });
        if (product) {
          const category = product.category || "Không xác định";
          if (!revenueByCategory[category]) {
            revenueByCategory[category] = 0;
          }
          revenueByCategory[category] += item.price * item.qty;
        }
      }
    }

    const revenueDataByCategory = Object.keys(revenueByCategory).map(category => ({
      category: category,
      revenue: revenueByCategory[category],
    }));

    res.status(200).json({
      success: true,
      data: {
        byMonth: revenueDataByMonth,
        byCategory: revenueDataByCategory,
      },
    });
  } catch (err) {
    console.error("Revenue stats error:", err);
    res.status(500).json({ message: "Lỗi khi tải thống kê doanh thu", success: false });
  }
});

// Feedback route
app.post("/feedback", async (req, res) => {
  try {
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.status(201).json({ message: "Gửi phản hồi thành công!", success: true });
  } catch (err) {
    console.error("Feedback error:", err);
    res.status(500).json({ message: "Lỗi server", success: false });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});