


import React, { useState } from "react";
import loginSigupImage from "../assets/login-animation.gif";
import { BiShow, BiHide } from "react-icons/bi";
import { Link, useNavigate } from "react-router-dom";
import { ImagetoBase64 } from "../utility/ImagetoBase64";
import { toast } from "react-hot-toast";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    image: "",
    role: "customer", // Mặc định là customer
  });

  const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleShowConfirmPassword = () => {
    setShowConfirmPassword((prev) => !prev); // chuyển đổi trạng thái(giá trị)
  };

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev, // giữ lại các giá trị hiện có trong state
      [name]: value,
    }));
  };

  const handleUploadProfileImage = async (e) => {
    if (e.target.files.length === 0) return;
    //Ảnh nhỏ (avatar, icon) ***
    //Lưu trữ tạm thời
    // Cần hiển thị ngay không cần server
    try {
      const imageData = await ImagetoBase64(e.target.files[0]);
      setData((prev) => ({
        ...prev,
        image: imageData,
      }));
    } catch (error) {
      console.error("Error converting image to Base64:", error);
      toast.error("Lỗi khi tải ảnh lên");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password, confirmPassword, role } = data;

    if (firstName && lastName && email && password && confirmPassword && role) {
      if (password === confirmPassword) {
        try {
          const fetchData = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/signup`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          });

          const dataRes = await fetchData.json();
          toast(dataRes.message);

          if (dataRes.alert) {
            navigate("/login");
          }
        } catch (error) {
          console.error("Signup error:", error);
          toast.error("Đăng ký thất bại. Vui lòng thử lại.");
        }
      } else {
        toast.error("Mật khẩu và xác nhận mật khẩu không khớp");
      }
    } else {
      toast.error("Vui lòng nhập đầy đủ thông tin");
    }
  };

  return (
    <div className="p-3 md:p-4">
      <div className="w-full max-w-sm bg-white m-auto flex flex-col p-4 shadow-md rounded-lg">
        <div className="w-20 h-20 overflow-hidden rounded-full drop-shadow-md shadow-md m-auto relative">
          <img src={data.image || loginSigupImage} className="w-full h-full" alt="Profile" />
          <label htmlFor="profileImage">
            <div className="absolute bottom-0 h-1/3 bg-slate-500 opacity-50 w-full text-center cursor-pointer">
              <p className="text-sm p-1 text-white">Upload</p>
            </div>
            <input
              type="file"
              id="profileImage"
              accept="image/*"
              className="hidden"
              onChange={handleUploadProfileImage}
            />
          </label>
        </div>
        <form className="w-full py-3 flex flex-col" onSubmit={handleSubmit}>
          <label htmlFor="firstName" className="text-sm font-medium text-slate-600">
            First Name
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            className="mt-1 w-full bg-slate-200 px-2 py-1 rounded focus-within:outline-blue-300"
            value={data.firstName}
            onChange={handleOnChange}
          />

          <label htmlFor="lastName" className="text-sm font-medium text-slate-600 mt-2">
            Last Name
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            className="mt-1 w-full bg-slate-200 px-2 py-1 rounded focus-within:outline-blue-300"
            value={data.lastName}
            onChange={handleOnChange}
          />

          <label htmlFor="email" className="text-sm font-medium text-slate-600 mt-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="mt-1 w-full bg-slate-200 px-2 py-1 rounded focus-within:outline-blue-300"
            value={data.email}
            onChange={handleOnChange}
          />

          <label htmlFor="password" className="text-sm font-medium text-slate-600 mt-2">
            Password
          </label>
          <div className="flex px-2 py-1 bg-slate-200 rounded mt-1 mb-2 focus-within:outline focus-within:outline-blue-300">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              className="w-full bg-slate-200 border-none outline-none"
              value={data.password}
              onChange={handleOnChange}
            />
            <span className="flex text-xl cursor-pointer" onClick={handleShowPassword}>
              {showPassword ? <BiShow /> : <BiHide />}
            </span>
          </div>

          <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-600">
            Confirm Password
          </label>
          <div className="flex px-2 py-1 bg-slate-200 rounded mt-1 mb-2 focus-within:outline focus-within:outline-blue-300">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              className="w-full bg-slate-200 border-none outline-none"
              value={data.confirmPassword}
              onChange={handleOnChange}
            />
            <span className="flex text-xl cursor-pointer" onClick={handleShowConfirmPassword}>
              {showConfirmPassword ? <BiShow /> : <BiHide />}
            </span>
          </div>

          <label htmlFor="role" className="text-sm font-medium text-slate-600">
            Vai trò
          </label>
          <select
            id="role"
            name="role"
            value={data.role}
            onChange={handleOnChange}
            className="mt-1 w-full bg-slate-200 px-2 py-1 rounded focus-within:outline-blue-300"
          >
            <option value="customer">Khách hàng</option>
            <option value="shipper">Shipper</option>
          </select>

          <button
            type="submit"
            className="w-full max-w-[150px] m-auto bg-red-500 hover:bg-red-600 cursor-pointer text-white text-xl font-medium text-center py-1 rounded-full mt-4"
          >
            Signup
          </button>
        </form>
        <p className="text-left text-sm mt-2">
          Already have account?{" "}
          <Link to="/login" className="text-red-500 underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;