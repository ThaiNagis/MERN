


import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { setOrders } from "../redux/productSlide";

const MyOrders = () => {
  const userData = useSelector((state) => state.user);
  const orders = useSelector((state) => state.product.orders);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userData._id) {
        //toast("Vui lòng đăng nhập để xem đơn hàng");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/user/orders/${userData._id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        if (data.success) {
          console.log("Fetched orders:", data.orders);
          dispatch(setOrders(data.orders || []));
        } else {
          toast.error(data.message || "Không thể tải đơn hàng");
        }
      } catch (error) {
        console.error("Fetch orders error:", error);
        toast.error("Lỗi khi tải đơn hàng");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userData._id, dispatch]);

  const handleCancelOrder = async (orderId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/cancel/${userData._id}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role: userData.role }),
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        const updatedOrders = orders.map((order) =>
          order._id.toString() === orderId ? { ...order, status: "Đã hủy" } : order
        );
        dispatch(setOrders(updatedOrders));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Cancel order error:", error);
      toast.error("Lỗi khi hủy đơn hàng");
    }
  };

  const handleReceivedOrder = async (orderId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/received/${userData._id}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        const updatedOrders = orders.map((order) =>
          order._id.toString() === orderId
            ? {
                ...order,
                status: "Đã nhận",
                paymentStatus: order.paymentStatus === "Chưa thanh toán" ? "Đã thanh toán" : order.paymentStatus,
              }
            : order
        );
        dispatch(setOrders(updatedOrders));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Received order error:", error);
      toast.error("Lỗi khi xác nhận nhận hàng");
    }
  };

  return (
    <div className="p-4 md:p-6 min-h-[calc(100vh-64px)] bg-slate-100">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
        Đơn hàng của tôi
      </h2>
      {loading ? (
        <div className="flex justify-center items-center">
          <p className="text-lg">Đang tải...</p>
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
                <th className="p-3 border-b text-left">Thanh toán</th>
                <th className="p-3 border-b text-left">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id || index} className="border-b hover:bg-slate-50">
                  <td className="p-3">
                    <Link to={`/order/${order._id || index}`} className="text-blue-500 hover:underline">
                      {order._id || `ORDER-${index}`}
                    </Link>
                  </td>
                  <td className="p-3">
                    {new Date(order.createdAt || Date.now()).toLocaleString("vi-VN", {
                      dateStyle: "medium", //Chuyển createdAt thành đối tượng Date, nếu không có thì dùng thời gian hiện tại.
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
                        {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.zip}
                      </p>
                    ) : (
                      <p className="text-gray-500">Không có địa chỉ</p>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-semibold ${
                        order.status === "Đã nhận"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Đã giao"
                          ? "bg-blue-100 text-blue-700"
                          : order.status === "Đã lấy hàng"
                          ? "bg-yellow-200 text-yellow-800"
                          : order.status === "Đã xác nhận"
                          ? "bg-indigo-200 text-indigo-800"
                          : order.status === "Đang xử lý"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-semibold ${
                        order.paymentStatus === "Đã thanh toán"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.paymentStatus || "Chưa thanh toán"}
                    </span>
                  </td>
                  <td className="p-3">
                    {order.status === "Đang xử lý" && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Hủy đơn
                      </button>
                    )}
                    {order.status === "Đã giao" && (
                      <button
                        onClick={() => handleReceivedOrder(order._id)}
                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                      >
                        Đã nhận
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-lg text-slate-500">Chưa có đơn hàng nào.</p>
          <Link
            to="/menu"
            className="mt-4 inline-block bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Mua sắm ngay
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyOrders;