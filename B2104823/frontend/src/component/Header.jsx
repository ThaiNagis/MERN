

import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineUserCircle } from "react-icons/hi";
import { BsCartFill } from "react-icons/bs";
import { FaTruck } from "react-icons/fa"; // Biểu tượng xe giao hàng cho shipper
import { useDispatch, useSelector } from "react-redux";
import { logoutRedux } from "../redux/userSlice";
import { toast } from "react-hot-toast";
import { setSearchResults } from "../redux/productSlide";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const userData = useSelector((state) => state.user);
  const orders = useSelector((state) => state.product.orders); // Lấy danh sách đơn hàng từ Redux
  const cartItemNumber = useSelector((state) => state.product.cartItem);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Tính số lượng đơn hàng "Đã xác nhận" cho shipper
  const pendingOrdersCount = orders.filter(
    (order) =>
      order.status === "Đã xác nhận" &&
      order.shipper?._id === userData._id
  ).length;

  const handleShowMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const handleLogout = () => {
    dispatch(logoutRedux());
    localStorage.removeItem("user");
    localStorage.removeItem("loginTime");
    toast("Đăng xuất thành công");
    navigate("/login");
  };

  // Hàm xử lý tìm kiếm
  const handleSearch = async (e) => {
    if ((e.type === "click" || e.key === "Enter") && searchQuery.trim()) {
      try {
        const res = await fetch(
          `${
            import.meta.env.VITE_REACT_APP_SERVER_DOMAIN
          }/product/search?q=${encodeURIComponent(searchQuery.trim())}`
        );
        const data = await res.json();
        if (data.success) {
          dispatch(setSearchResults(data.data)); // Lưu kết quả tìm kiếm
          navigate(`/menu/search/${encodeURIComponent(searchQuery.trim())}`); // Điều hướng đến route tìm kiếm
        } else {
          toast.error("Không tìm thấy sản phẩm");
          dispatch(setSearchResults([]));
        }
      } catch (error) {
        console.error("Search error:", error);
        toast.error("Lỗi khi tìm kiếm");
        dispatch(setSearchResults([]));
      }
      setSearchQuery(""); // Reset ô tìm kiếm
    }
  };

  return (
    <header className="fixed shadow-md w-full h-16 px-2 md:px-4 z-50 bg-white">
      <div className="flex items-center h-full justify-between">
        <Link to={""}>
          <div className="h-10">
            <img src={logo} className="h-full" />
          </div>
        </Link>

        <div className="flex items-center gap-4 md:gap-7">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              className="p-2 border rounded-lg w-full md:w-64 focus:outline-none"
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              🔍
            </button>
          </div>

          <nav className="flex gap-4 md:gap-6 text-base md:text-lg hidden md:flex">
            <Link to={""}>Home</Link>
            <Link to={"menu"}>Menu</Link>
            <Link to={"about"}>About</Link>
            <Link to={"contact"}>Contact</Link>
          </nav>
          <div className="text-2xl text-slate-600 relative">
            <Link to={"cart"}>
              <BsCartFill />
              <div className="absolute -top-1 -right-1 text-white bg-red-500 h-4 w-4 rounded-full m-0 p-0 text-sm text-center">
                {cartItemNumber.length}
              </div>
            </Link>
          </div>
          <div className="text-slate-600" onClick={handleShowMenu}>
            <div className="text-3xl cursor-pointer w-8 h-8 rounded-full overflow-hidden drop-shadow-md">
              {userData.image ? (
                <img src={userData.image} className="h-full w-full" />
              ) : (
                <HiOutlineUserCircle />
              )}
            </div>
            {showMenu && (
              <div className="absolute right-2 bg-white py-2 px-2 shadow drop-shadow-md flex flex-col min-w-[150px] md:min-w-[200px] text-center">
                {userData.role === "admin" && (
                  <>
                    <Link
                      to={"newproduct"}
                      className="whitespace-nowrap cursor-pointer py-1 hover:bg-gray-100"
                    >
                      Thêm sản phẩm
                    </Link>
                    <Link
                      to={"manage-products"}
                      className="whitespace-nowrap cursor-pointer py-1 hover:bg-gray-100"
                    >
                      Quản lý sản phẩm
                    </Link>
                    <Link
                      to={"admin-orders"}
                      className="whitespace-nowrap cursor-pointer py-1 hover:bg-gray-100"
                    >
                      Admin Orders
                    </Link>
                    <Link to="/revenue-stats" className="hover:underline">
                    Thống kê doanh thu
                  </Link>
                  </>
                )}
                {userData.role === "shipper" && (
                  <Link
                    to={"shipper-orders"}
                    className="whitespace-nowrap cursor-pointer py-1 flex items-center justify-center gap-2 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 rounded"
                  >
                    <FaTruck className="text-lg" />
                    Shipper Orders
                    {pendingOrdersCount > 0 && (
                      <span className="bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full">
                        {pendingOrdersCount}
                      </span>
                    )}
                  </Link>
                )}
                {userData.role === "customer" && (
                  <>
                    <Link
                      to={"address"}
                      className="whitespace-nowrap cursor-pointer py-1 hover:bg-gray-100"
                    >
                      Save Address
                    </Link>
                    <Link
                      to={"my-orders"}
                      className="whitespace-nowrap cursor-pointer py-1 hover:bg-gray-100"
                    >
                      My Orders
                    </Link>
                  </>
                )}
                {userData.image ? (
                  <p
                    className="cursor-pointer text-white px-2 py-1 bg-red-500 mt-2 rounded"
                    onClick={handleLogout}
                  >
                    Logout ({userData.firstName})
                  </p>
                ) : (
                  <Link
                    to={"login"}
                    className="whitespace-nowrap cursor-pointer px-2 py-1 hover:bg-gray-100"
                  >
                    Login
                  </Link>
                )}
                <nav className="text-base md:text-lg flex flex-col md:hidden border-t mt-2 pt-2">
                  <Link to={""} className="px-2 py-1 hover:bg-gray-100">
                    Home
                  </Link>
                  <Link to={"menu"} className="px-2 py-1 hover:bg-gray-100">
                    Menu
                  </Link>
                  <Link to={"about"} className="px-2 py-1 hover:bg-gray-100">
                    About
                  </Link>
                  <Link to={"contact"} className="px-2 py-1 hover:bg-gray-100">
                    Contact
                  </Link>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;