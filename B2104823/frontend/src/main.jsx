import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom"; //quản lý định tuyến
// createBrowserRouter: Tạo một router sử dụng HTML5 history API để quản lý định tuyến phía client.
// createRoutesFromElements: Chuyển đổi các phần tử JSX (các <Route>) thành cấu hình định tuyến.
// Route: Xác định một tuyến (route) cụ thể, ánh xạ URL tới một thành phần giao diện.
// RouterProvider: Cung cấp router cho ứng dụng để xử lý điều hướng.
import Home from "./page/Home";
import Menu from "./page/Menu";
import About from "./page/About";
import Contact from "./page/Contact";
import Newproduct from "./page/Newproduct.jsx";
import Login from "./page/login.jsx";
import Signup from "./page/Signup.jsx";
import { store } from "./redux/index.jsx";
import { Provider } from "react-redux";
import Cart from "./page/Cart"; // Thêm dòng này
import Success from "./page/Success.jsx";
import SuccessCOD from "./page/SuccessCOD.jsx";
import Cancel from "./page/Cancel.jsx";
import ManageProducts from "./page/ManageProducts.jsx"; // Thêm import
import EditProduct from "./page/EditProduct.jsx";
import Address from "./page/Address.jsx";
import MyOrders from "./page/MyOrders.jsx";
import ShipperOrders from "./page/ShipperOrders"; // Thêm route cho Shipper
import AdminOrders from "./page/AdminOrders"; // Thêm route cho Admin
import RevenueStats from "./page/RevenueStats";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      {/* <Route  path='menu' element={<Menu/>}/> */}
      <Route path="menu" element={<Menu />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="login" element={<Login />} />
      <Route path="newproduct" element={<Newproduct />} />
      <Route path="signup" element={<Signup />} />
      <Route path="cart" element={<Cart />} />
      <Route path="Success" element={<Success />} />
      <Route path="SuccessCOD" element={<SuccessCOD />} />
      <Route path="Cancel" element={<Cancel />} />
      <Route path="manage-products" element={<ManageProducts />} />{" "}
      {/* Thêm route */}
      <Route path="edit-product/:id" element={<EditProduct />} />{" "}
      {/* Thêm route */}
      <Route path="address" element={<Address />} /> {/* Thêm route */}
      <Route path="menu/:filterby" element={<Menu />} />{" "}
      {/* Route cho sản phẩm cụ thể */}
      <Route path="menu/search/:query" element={<Menu />} />{" "}
      {/* Route cho tìm kiếm */}
      <Route path="my-orders" element={<MyOrders />} />{" "}
      {/* Sửa từ 'My-order' thành 'my-orders' */}
      <Route path="/shipper-orders" element={<ShipperOrders />} />{" "}
      {/* Route cho Shipper */}
      <Route path="/admin-orders" element={<AdminOrders />} />{" "}
      {/* Route cho Admin */}
      <Route path="/order/:id" element={<div>Chi tiết đơn hàng</div>} />{" "}
      {/* Placeholder */}
      <Route path="/revenue-stats" element={<RevenueStats />} />
    </Route>
  )
);
createRoot(document.getElementById("root")).render(
  //Provider bọc toàn bộ ứng dụng, đảm bảo mọi thành phần đều có thể sử dụng Redux để quản lý trạng thái.
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
