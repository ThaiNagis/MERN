

// export default AdminOrders;
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { setOrders } from "../redux/productSlide";

const AdminOrders = () => {
  const userData = useSelector((state) => state.user);
  const orders = useSelector((state) => state.product.orders);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [shippers, setShippers] = useState([]);
  const [selectedShipper, setSelectedShipper] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userData._id || userData.role !== "admin") {
        //toast("Bạn không có quyền truy cập!");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/admin/orders`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        if (data.success) {
          dispatch(setOrders(data.orders || []));
        } else {
          toast.error(data.message || "Không thể tải đơn hàng");
        }
      } catch (error) {
        console.error("Fetch all orders error:", error);
        toast.error("Lỗi khi tải đơn hàng");
      } finally {
        setLoading(false);
      }
    };

    const fetchShippers = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/shippers`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        if (data.success) {
          setShippers(data.shippers || []);
        } else {
          toast.error(data.message || "Không thể tải danh sách shipper");
        }
      } catch (error) {
        console.error("Fetch shippers error:", error);
        toast.error("Lỗi khi tải danh sách shipper");
      }
    };

    fetchOrders();
    fetchShippers();
  }, [userData._id, userData.role, dispatch]);

  const handleConfirmOrder = async (userId, orderId) => {
    const shipperId = selectedShipper[orderId];
    if (!shipperId) {
      toast.error("Vui lòng chọn shipper trước khi xác nhận!");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/confirm/${userId}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ shipperId }),
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.message);
        const updatedOrders = orders.map((order) =>
          order._id.toString() === orderId
            ? { ...order, status: "Đã xác nhận", shipper: shippers.find(s => s._id === shipperId) }
            : order
        );
        dispatch(setOrders(updatedOrders));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Confirm order error:", error);
      toast.error("Lỗi khi xác nhận đơn hàng");
    }
  };

  const handleCancelOrder = async (userId, orderId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/order/cancel/${userId}/${orderId}`,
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

  const handleShipperChange = (orderId, shipperId) => {
    setSelectedShipper((prev) => ({
      ...prev,
      [orderId]: shipperId,
    }));
  };

  return (
    <div className="p-4 md:p-6 min-h-[calc(100vh-64px)] bg-slate-100">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
        Quản lý đơn hàng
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
                <th className="p-3 border-b text-left">Khách hàng</th>
                <th className="p-3 border-b text-left">Ngày đặt</th>
                <th className="p-3 border-b text-left">Sản phẩm</th>
                <th className="p-3 border-b text-left">Tổng tiền</th>
                <th className="p-3 border-b text-left">Địa chỉ giao hàng</th>
                <th className="p-3 border-b text-left">Shipper</th>
                <th className="p-3 border-b text-left">Trạng thái</th>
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
                    {order.customer ? `${order.customer.firstName} ${order.customer.lastName}` : "N/A"}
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
                        {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.zip}
                      </p>
                    ) : (
                      <p className="text-gray-500">Không có địa chỉ</p>
                    )}
                  </td>
                  <td className="p-3">
                    {order.status === "Đang xử lý" ? (
                      <select
                        value={selectedShipper[order._id] || ""}
                        onChange={(e) => handleShipperChange(order._id, e.target.value)}
                        className="border rounded p-1"
                      >
                        <option value="">Chọn shipper</option>
                        {shippers.map((shipper) => (
                          <option key={shipper._id} value={shipper._id}>
                            {shipper.firstName} {shipper.lastName}
                          </option>
                        ))}
                      </select>
                    ) : order.shipper ? (
                      `${order.shipper.firstName} ${order.shipper.lastName}`
                    ) : (
                      "Chưa phân công"
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm whitespace-nowrap transition-all duration-200 hover:opacity-80 ${
                        order.status === "Đã nhận"
                          ? "bg-green-500 text-white"
                          : order.status === "Đã giao"
                          ? "bg-blue-500 text-white"
                          : order.status === "Đã lấy hàng"
                          ? "bg-amber-500 text-white"
                          : order.status === "Đã xác nhận"
                          ? "bg-indigo-500 text-white"
                          : order.status === "Đang xử lý"
                          ? "bg-orange-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {order.status === "Đang xử lý" && (
                      <>
                        <button
                          onClick={() => handleConfirmOrder(order.customer._id, order._id)}
                          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600 mr-2"
                        >
                          Xác nhận
                        </button>
                        <button
                          onClick={() => handleCancelOrder(order.customer._id, order._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Hủy đơn
                        </button>
                      </>
                    )}
                    {["Đã xác nhận", "Đã lấy hàng"].includes(order.status) && (
                      <button
                        onClick={() => handleCancelOrder(order.customer._id, order._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Hủy đơn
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
        </div>
      )}
    </div>
  );
};

export default AdminOrders;