

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import CarProduct from "../component/carProduct";
import emptyCartImage from "../assets/empty.gif";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { addOrder, clearOrders, clearCart } from "../redux/productSlide";

const Cart = () => {
  const productCartItem = useSelector((state) => state.product.cartItem);
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(-1);
  const [paymentMethod, setPaymentMethod] = useState("stripe");

  const totalPrice = productCartItem.reduce(
    (acc, curr) => acc + parseInt(curr.total),
    0
  );
  const totalQty = productCartItem.reduce(
    (acc, curr) => acc + parseInt(curr.qty),
    0
  );

  useEffect(() => {
    if (user.addresses && user.addresses.length > 0) {
      if (user.addresses.length === 1) {
        setSelectedAddressIndex(0);
      } else if (user.defaultAddressIndex >= 0 && user.defaultAddressIndex < user.addresses.length) {
        setSelectedAddressIndex(user.defaultAddressIndex);
      }
    }
  }, [user.addresses, user.defaultAddressIndex]);

  const handlePayment = async () => {
    if (!user.email) {
      toast("Bạn chưa đăng nhập!");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
      return;
    }

    if (!user.addresses || user.addresses.length === 0) {
      toast("Vui lòng thêm địa chỉ trước khi thanh toán!");
      setTimeout(() => {
        navigate("/address");
      }, 1000);
      return;
    }

    if (selectedAddressIndex < 0 || selectedAddressIndex >= user.addresses.length) {
      toast("Vui lòng chọn địa chỉ giao hàng!");
      return;
    }

    const selectedAddress = user.addresses[selectedAddressIndex];

    if (paymentMethod === "stripe") {
      const stripePromise = await loadStripe(
        import.meta.env.VITE_REACT_APP_STRIPE_PUBLIC_KEY
      );

      try {
        const res = await fetch(
          `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/checkout-payment`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify({
              items: productCartItem,
              userEmail: user.email,
              selectedAddress,
            }),
          }
        );

        if (!res.ok) {
          throw new Error("Lỗi khi tạo session thanh toán");
        }

        const data = await res.json();
        console.log("Checkout response:", data);

        if (data.order) {
          dispatch(addOrder(data.order));
          dispatch(clearOrders());
          dispatch(clearCart());
        }

        toast("Redirect to payment Gateway...!");
        stripePromise.redirectToCheckout({ sessionId: data.sessionId }); // chuyển huowngd người dùng đến trang thanh toán stripe với sessionID do server cung cấp
      } catch (error) {
        console.error("Payment error:", error);
        toast.error("Lỗi khi thanh toán qua ngân hàng");
      }
    } else if (paymentMethod === "cod") {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/checkout-cod`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify({
              items: productCartItem,
              userEmail: user.email,
              selectedAddress,
            }),
          }
        );

        const data = await res.json();
        if (data.success) {
          dispatch(addOrder(data.order));
          dispatch(clearOrders());
          dispatch(clearCart());
          toast.success(data.message);
          navigate("/successCOD"); // Điều hướng đến trang Success thay vì /my-orders
        } else {
          toast.error(data.error || "Lỗi khi đặt hàng COD");
        }
      } catch (error) {
        console.error("COD payment error:", error);
        toast.error("Lỗi khi đặt hàng COD");
      }
    }
  };

  return (
    <>
      <div className="p-2 md:p-4">
        <h2 className="text-lg md:text-2xl font-bold text-slate-600">
          Giỏ hàng của bạn
        </h2>

        {productCartItem[0] ? (
          <div className="my-4 flex gap-3">
            <div className="w-full max-w-3xl">
              {productCartItem.map((el) => (
                <CarProduct
                  key={el._id}
                  id={el._id}
                  name={el.name}
                  image={el.image}
                  category={el.category}
                  qty={el.qty}
                  total={el.total}
                  price={el.price}
                />
              ))}
            </div>

            <div className="w-full max-w-md ml-auto bg-white rounded-lg shadow-md p-4">
              <h2 className="bg-blue-500 text-white p-3 text-lg font-semibold rounded-t-lg">
                Summary
              </h2>

              <div className="flex justify-between items-center w-full py-3 text-lg border-b">
                <p className="text-gray-700">Total Qty</p>
                <p className="text-gray-900 font-bold w-20 text-right">
                  {totalQty}
                </p>
              </div>

              <div className="flex justify-between items-center w-full py-3 text-lg border-b">
                <p className="text-gray-700">Total price</p>
                <p className="text-gray-900 font-bold w-20 text-right">
                  {totalPrice}.000 <span className="text-red-500">VND</span>
                </p>
              </div>

              <div className="py-3 border-b">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Địa chỉ giao hàng
                </h3>
                {user.addresses && user.addresses.length > 0 ? (
                  user.addresses.length === 1 ? (
                    <div className="p-2 border rounded-lg bg-blue-50">
                      <p>
                        {user.addresses[0].street}, {user.addresses[0].city}, {user.addresses[0].state}, {user.addresses[0].zip}
                      </p>
                      <p>Điện thoại: {user.addresses[0].phone}</p>
                      <p className="text-sm text-gray-500 mt-1">Địa chỉ này sẽ được sử dụng để giao hàng.</p>
                    </div>
                  ) : (
                    <div>
                      {user.addresses.map((address, index) => (
                        <div
                          key={index}
                          className={`p-2 mb-2 border rounded-lg cursor-pointer ${
                            selectedAddressIndex === index
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-300"
                          }`}
                          onClick={() => setSelectedAddressIndex(index)}
                        >
                          <p>
                            {address.street}, {address.city}, {address.state}, {address.zip}
                          </p>
                          <p>Điện thoại: {address.phone}</p>
                          {index === user.defaultAddressIndex && (
                            <p className="text-sm text-green-600 mt-1">Địa chỉ mặc định</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  <p className="text-gray-500">
                    Chưa có địa chỉ. Vui lòng thêm địa chỉ trước khi thanh toán.
                  </p>
                )}
              </div>

              <div className="py-3 border-b">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Phương thức thanh toán
                </h3>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="stripe">Thanh toán qua ngân hàng</option>
                  <option value="cod">Thanh toán COD (trực tiếp với shipper)</option>
                </select>
              </div>

              <button
                className="bg-red-500 w-full py-3 text-white font-bold rounded-b-lg mt-3 hover:bg-red-600 transition duration-300"
                onClick={handlePayment}
              >
                Thanh toán
              </button>
            </div>
          </div>
        ) : (
          <div className="flex w-full justify-center items-center flex-col">
            <img src={emptyCartImage} className="w-full max-w-sm" />
            <p className="text-slate-500 text-3xl font-bold">
              Giỏ hàng trống
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;