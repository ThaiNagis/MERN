



import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom"; // Thêm useNavigate
import { setOrders } from "../redux/productSlide";

const ShipperOrders = () => {
  const userData = useSelector((state) => state.user);
  const orders = useSelector((state) => state.product.orders);
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Thêm navigate để điều hướng
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userData._id) {
        //toast.error("Vui lòng đăng nhập để xem đơn hàng!");
        navigate("/login");
        return;
      }

      if (userData.role !== "shipper") {
        toast.error("Bạn không có quyền truy cập!");
        navigate("/");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(
          `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/shipper/orders/${userData._id}`, //lấy danh sách đơn hàng
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await res.json();
        if (data.success) {
          dispatch(setOrders(data.orders || []));
        } else {
          toast.error(data.message || "Không thể tải đơn hàng");
        }
      } catch (error) {
        console.error("Fetch shipper orders error:", error);
        toast.error("Lỗi khi tải đơn hàng");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userData._id, userData.role, dispatch, navigate]);

  const handlePickupOrder = async (userId, orderId) => {
    if (!userId || !orderId) {
      toast.error("Không tìm thấy thông tin đơn hàng hoặc khách hàng");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/pickup/${userId}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ shipperId: userData._id }),
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        const updatedOrders = orders.map((order) =>
          order._id.toString() === orderId ? { ...order, status: "Đã lấy hàng" } : order
        );
        dispatch(setOrders(updatedOrders));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Pickup order error:", error);
      toast.error("Lỗi khi xác nhận lấy hàng");
    }
  };

  const handleDeliveredOrder = async (userId, orderId) => {
    if (!userId || !orderId) {
      toast.error("Không tìm thấy thông tin đơn hàng hoặc khách hàng");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/delivered/${userId}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ shipperId: userData._id }),
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        const updatedOrders = orders.map((order) =>
          order._id.toString() === orderId ? { ...order, status: "Đã giao" } : order
        );
        dispatch(setOrders(updatedOrders));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Delivered order error:", error);
      toast.error("Lỗi khi xác nhận giao hàng");
    }
  };

  return (
    <div className="p-4 md:p-6 min-h-[calc(100vh-64px)] bg-slate-100">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
        Đơn hàng được giao
      </h2>
      {loading ? (
        <div className="flex justify-center items-center">
          <p className="text-lg text-slate-500">Đang tải...</p>
        </div>
      ) : orders.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-3 border-b text-left">Mã đơn hàng</th>
                <th className="p-3 border-b text-left">Ngày đặt</th>
                <th className="p-3 border-b text-left">Sản phẩm</th>
                <th className="p-3 border-b text-left">Tổng tiền</th>
                <th className="p-3 border-b text-left">Địa chỉ giao hàng</th>
                <th className="p-3 border-b text-left">Trạng thái</th>
                <th className="p-3 border-b text-left">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id || index} className="border-b hover:bg-slate-50">
                  <td className="p-3">
                    <Link
                      to={`/order/${order._id || index}`}
                      className="text-blue-500 hover:underline"
                    >
                      {order._id || `ORDER-${index}`}
                    </Link>
                  </td>
                  <td className="p-3">
                    {new Date(order.createdAt || Date.now()).toLocaleString("vi-VN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                  <td className="p-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="mb-1">
                        {item.name} (x{item.qty})
                      </div>
                    ))}
                  </td>
                  <td className="p-3">
                    {order.totalPrice.toLocaleString("vi-VN")} VND
                  </td>
                  <td className="p-3">
                    {order.shippingAddress ? (
                      <p>
                        {order.shippingAddress.street}, {order.shippingAddress.city},{" "}
                        {order.shippingAddress.state}, {order.shippingAddress.zip}
                      </p>
                    ) : (
                      <p className="text-gray-500">Không có địa chỉ</p>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        order.status === "Đã nhận"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Đã giao"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Đã lấy hàng"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Đã xác nhận"
                          ? "bg-purple-100 text-purple-700"
                          : order.status === "Đang xử lý"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-2">
                    {order.status === "Đã xác nhận" && order.customer?._id ? (
                      <button
                        onClick={() => handlePickupOrder(order.customer._id, order._id)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Đã lấy hàng
                      </button>
                    ) : null}
                    {order.status === "Đã lấy hàng" && order.customer?._id ? (
                      <button
                        onClick={() => handleDeliveredOrder(order.customer._id, order._id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Đã giao
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-lg text-slate-500">Chưa có đơn hàng nào được giao.</p>
        </div>
      )}
    </div>
  );
};

export default ShipperOrders;