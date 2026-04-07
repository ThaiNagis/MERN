

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { addAddress, updateAddress, deleteAddress } from "../redux/userSlice";

// Danh sách 63 tỉnh/thành phố Việt Nam
const provinces = [
  "Hà Nội", "Hà Giang", "Cao Bằng", "Bắc Kạn", "Tuyên Quang", "Lào Cai", "Điện Biên", "Lai Châu", "Sơn La", "Yên Bái", "Hòa Bình", "Thái Nguyên", "Lạng Sơn", "Quảng Ninh", "Bắc Giang", "Phú Thọ", "Vĩnh Phúc", "Bắc Ninh", "Hải Dương", "Hải Phòng", "Hưng Yên", "Thái Bình", "Hà Nam", "Nam Định", "Ninh Bình", "Thanh Hóa", "Nghệ An", "Hà Tĩnh", "Quảng Bình", "Quảng Trị", "Thừa Thiên Huế", "Đà Nẵng", "Quảng Nam", "Quảng Ngãi", "Bình Định", "Phú Yên", "Khánh Hòa", "Ninh Thuận", "Bình Thuận", "Kon Tum", "Gia Lai", "Đắk Lắk", "Đắk Nông", "Lâm Đồng", "Bình Phước", "Tây Ninh", "Bình Dương", "Đồng Nai", "Bà Rịa - Vũng Tàu", "Hồ Chí Minh", "Long An", "Tiền Giang", "Bến Tre", "Trà Vinh", "Vĩnh Long", "Đồng Tháp", "An Giang", "Kiên Giang", "Cần Thơ", "Hậu Giang", "Hà Tiên", "Sóc Trăng", "Bạc Liêu", "Cà Mau"
];

const Address = () => {
  const userData = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const { street, city, state, zip, phone } = newAddress;
    if (street && city && state && zip && phone) {
      try {
        console.log("Sending address data:", { userId: userData._id, address: newAddress }); // Thêm mới: Debug dữ liệu gửi đi
        if (!userData._id) {
          toast("Vui lòng đăng nhập để thêm địa chỉ");
          return;
        }
        const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/user/address`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: userData._id, address: newAddress }),
        });
        const data = await res.json();// chuyen phan hoi tu API thành JSON
        console.log("Response from server:", data); // Thêm mới: Debug phản hồi
        if (data.success) {
          dispatch(addAddress(newAddress));
          toast("Thêm địa chỉ thành công");
          setNewAddress({ street: "", city: "", state: "", zip: "", phone: "" });
        } else {
          toast(data.message || "Thêm địa chỉ thất bại"); // Sửa đổi: Hiển thị thông báo cụ thể
        }
      } catch (error) {
        console.error("Fetch error:", error); // Thêm mới: Debug lỗi
        toast("Thêm địa chỉ thất bại do lỗi mạng");
      }
    } else {
      toast("Vui lòng nhập đầy đủ thông tin");
    }
  };

  const handleEditAddress = (index) => {
    setEditIndex(index);
    setNewAddress(userData.addresses[index]); // ddienf thông tin vào form
  };

  const handleUpdateAddress = async (e) => {
    e.preventDefault();
    try {
      if (!userData._id) {
        toast("Vui lòng đăng nhập để cập nhật địa chỉ");
        return;
      }
      const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/user/address/${userData._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ address: newAddress, index: editIndex }),
      });
      const data = await res.json();
      if (data.success) {
        dispatch(updateAddress({ index: editIndex, address: newAddress }));
        toast("Cập nhật địa chỉ thành công");
        setEditIndex(null);
        setNewAddress({ street: "", city: "", state: "", zip: "", phone: "" });
      } else {
        toast(data.message || "Cập nhật địa chỉ thất bại"); // Sửa đổi: Hiển thị thông báo cụ thể
      }
    } catch (error) {
      console.error("Fetch error:", error); // Thêm mới: Debug lỗi
      toast("Cập nhật địa chỉ thất bại do lỗi mạng");
    }
  };

  const handleDeleteAddress = async (index) => {
    try {
      if (!userData._id) {
        toast("Vui lòng đăng nhập để xóa địa chỉ");
        return;
      }
      const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/user/address/${userData._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ index }),
      });
      const data = await res.json();
      if (data.success) {
        dispatch(deleteAddress(index));
        toast("Xóa địa chỉ thành công");
      } else {
        toast(data.message || "Xóa địa chỉ thất bại"); // Sửa đổi: Hiển thị thông báo cụ thể
      }
    } catch (error) {
      console.error("Fetch error:", error); // Thêm mới: Debug lỗi
      toast("Xóa địa chỉ thất bại do lỗi mạng");
    }
  };

  return (
    <div className="p-2 md:p-4 min-h-[calc(100vh-64px)]">
      <h2 className="text-lg md:text-2xl font-bold text-slate-600 mb-4">
        Quản lý địa chỉ
      </h2>

      {/* Form thêm/sửa địa chỉ */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-4 max-w-md mx-auto">
        <h3 className="text-lg font-semibold mb-2">
          {editIndex !== null ? "Sửa địa chỉ" : "Thêm địa chỉ mới"}
        </h3>
        <form onSubmit={editIndex !== null ? handleUpdateAddress : handleAddAddress} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div>
              <label htmlFor="street" className="block text-sm font-medium">Đường</label>
              <input
                type="text"
                id="street"
                name="street"
                className="w-full p-1 border rounded text-sm"
                value={newAddress.street}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium">Huyện/Thành phố</label>
              <input
                type="text"
                id="city"
                name="city"
                className="w-full p-1 border rounded text-sm"
                value={newAddress.city}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label htmlFor="state" className="block text-sm font-medium">Tỉnh/Thành phố</label>
              <select
                id="state"
                name="state"
                className="w-full p-1 border rounded text-sm"
                value={newAddress.state}
                onChange={handleInputChange}
              >
                <option value="">Chọn tỉnh/thành phố</option>
                {provinces.map((province, index) => (
                  <option key={index} value={province}>{province}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="zip" className="block text-sm font-medium">Mã bưu điện</label>
              <input
                type="text"
                id="zip"
                name="zip"
                className="w-full p-1 border rounded text-sm"
                value={newAddress.zip}
                onChange={handleInputChange}
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="phone" className="block text-sm font-medium">Số điện thoại</label>
              <input
                type="text"
                id="phone"
                name="phone"
                className="w-full p-1 border rounded text-sm"
                value={newAddress.phone}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="mt-2 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
            >
              {editIndex !== null ? "Cập nhật" : "Thêm"}
            </button>
            {editIndex !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditIndex(null);
                  setNewAddress({ street: "", city: "", state: "", zip: "", phone: "" });
                }}
                className="mt-2 bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
              >
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Danh sách địa chỉ */}
      <div className="bg-white p-4 rounded-lg shadow-md max-w-md mx-auto">
        <h3 className="text-lg font-semibold mb-2">Danh sách địa chỉ</h3>
        {userData.addresses.length > 0 ? (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-1 border">Đường</th>
                <th className="p-1 border">Thành phố</th>
                <th className="p-1 border">Tỉnh/Thành phố</th>
                <th className="p-1 border">Mã bưu điện</th>
                <th className="p-1 border">Số điện thoại</th>
                <th className="p-1 border">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {userData.addresses.map((address, index) => (
                <tr key={index} className="border-b">
                  <td className="p-1">{address.street}</td>
                  <td className="p-1">{address.city}</td>
                  <td className="p-1">{address.state}</td>
                  <td className="p-1">{address.zip}</td>
                  <td className="p-1">{address.phone}</td>
                  <td className="p-1 flex gap-1">
                    <button
                      onClick={() => handleEditAddress(index)}
                      className="bg-yellow-500 text-white px-2 py-0.5 rounded text-xs hover:bg-yellow-600"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDeleteAddress(index)}
                      className="bg-red-500 text-white px-2 py-0.5 rounded text-xs hover:bg-red-600"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm">Chưa có địa chỉ nào.</p>
        )}
      </div>
    </div>
  );
};

export default Address;