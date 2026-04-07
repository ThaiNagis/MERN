import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";

const OrderDetail = () => {
  const { id } = useParams(); // Lấy id của đơn hàng từ URL
  const userData = useSelector((state) => state.user); // Lấy thông tin người dùng từ Redux store
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  // Lấy thông tin chi tiết đơn hàng
  useEffect(() => {
    const fetchOrder = async () => {
      if (!userData._id) {
        toast.error("Vui lòng đăng nhập!");
        navigate("/login");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(
          `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/user/orders/${userData._id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data = await res.json();
        if (data.success) {
          const selectedOrder = data.orders.find(
            (order) => order._id === id
          );
          if (selectedOrder) {
            setOrder(selectedOrder);
          } else {
            toast.error("Không tìm thấy đơn hàng!");
            navigate("/my-orders");
          }
        } else {
          toast.error(data.message || "Không thể tải đơn hàng");
        }
      } catch (error) {
        console.error("Fetch order error:", error);
        toast.error("Lỗi khi tải chi tiết đơn hàng");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, userData._id, navigate]);

  if (loading) {
    return (
      <div className="p-4 text-center">
        <p className="text-lg">Đang tải...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-4 text-center">
        <p className="text-lg text-red-500">Không tìm thấy đơn hàng.</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 min-h-[calc(100vh-64px)] bg-slate-100">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
        Chi tiết đơn hàng #{order._id}
      </h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Thông tin đơn hàng */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Thông tin đơn hàng</h3>
            <p>
              <strong>Ngày đặt:</strong>{" "}
              {new Date(order.createdAt).toLocaleString("vi-VN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
            <p>
              <strong>Trạng thái:</strong>{" "}
              <span
                className={`px-2 py-1 rounded-full text-sm ${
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
            </p>
            <p>
              <strong>Thanh toán:</strong>{" "}
              <span
                className={`px-2 py-1 rounded-full text-sm ${
                  order.paymentStatus === "Đã thanh toán"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.paymentStatus}
              </span>
            </p>
            <p>
              <strong>Tổng tiền:</strong>{" "}
              {order.totalPrice.toLocaleString("vi-VN")} VND
            </p>
          </div>

          {/* Địa chỉ giao hàng */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Địa chỉ giao hàng</h3>
            {order.shippingAddress ? (
              <>
                <p>
                  {order.shippingAddress.street}, {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state}, {order.shippingAddress.zip}
                </p>
                <p>
                  <strong>Số điện thoại:</strong> {order.shippingAddress.phone}
                </p>
              </>
            ) : (
              <p className="text-gray-500">Không có địa chỉ</p>
            )}
          </div>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Sản phẩm</h3>
          <div className="border-t pt-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between py-2">
                <p>
                  {item.name} (x{item.qty})
                </p>
                <p>{(item.price * item.qty).toLocaleString("vi-VN")} VND</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;