import React from "react";
import loginSigupImage from "../assets/login-animation.gif";
import { BiShow } from "react-icons/bi";
import { BiHide } from "react-icons/bi";
import { useState } from "react";
import { Link } from "react-router-dom";
import {toast} from "react-hot-toast"
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRedux } from "../redux/userSlice";


const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
    
    const [data, setData] = useState({
      email: "",
      password: "",
    });
  
    const navigate = useNavigate()

    const userData = useSelector((state) => state.user);

    
    const dispatch = useDispatch()
    
    const handleShowPassword = () => {
      setShowPassword((preve) => !preve);
    };
  
    const handleOnChange = (e) => {
      const { name, value } = e.target; // Destructuring đúng
  
      setData((preve) => ({
        ...preve,
        [name]: value, // Cập nhật state động
      }));
    };
  
  
    // const handleSubmit = async(e) =>{
    //   e.preventDefault()
    //   const {email,password} = data
    //   if(email && password){
    //     const fetchData = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/login`,{
    //       method : "POST",
    //       headers : {
    //         "content-type" : "application/json"
    //       },
    //       body :JSON.stringify(data)
    //       })
    //       const dataRes= await fetchData.json()
    //       console.log(dataRes)
    //       toast(dataRes.message)
          
    //       if(dataRes.alert){
    //         navigate("/")
    //       }
    //   }
    //   else{
    //     alert("Please enter required fields")
    //   }
    // }
  
    const handleSubmit = async (e) => {
      e.preventDefault(); //ngăn reload trang
      const { email, password } = data;
    
      if (email && password) {
        try {
          const fetchData = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
          });
    
          // Kiểm tra phản hồi từ server
          if (!fetchData.ok) {
            // throw new Error("Lỗi server");
            const errorData = await fetchData.json();
          throw new Error(errorData.message || "Lỗi server");
          }
    
          const dataRes = await fetchData.json();
          console.log("Login response:",dataRes)
          console.log( dataRes.message);
    
          toast(dataRes.message);
          // if (dataRes.alert) {
          //   dispatch(loginRedux(dataRes))
          //   setTimeout(()=>{
          //     navigate("/");
          //   },1000)
          // }
          if (dataRes.alert) {
            dispatch(loginRedux(dataRes));
          
            // ✅ Lưu vào localStorage
            const loginTime = new Date().getTime();
            localStorage.setItem("user", JSON.stringify(dataRes));
            localStorage.setItem("loginTime", new Date().getTime().toString());
          
            setTimeout(() => {
              navigate("/");
            }, 1000);
          }
          
          console.log(userData)
        } catch (error) {
          console.error("Error:", error);
          toast("Đăng nhập thất bại. Vui lòng thử lại.");
        }
      } else {
        toast("Vui lòng nhập đầy đủ thông tin");
      }
    };
  
  
  
    return (
    <div className="p-3 md:p-4">
      <div className="w-full max-w-sm bg-white m-auto  flex flex-col p-2">
        <div className="w-20 overflow-hidden rounded-full  drop-shadow-md shadow-md m-auto">
          <img src={loginSigupImage} className="w-full" />
        </div>
        <form className="w-full py-3  flex flex-col" onSubmit={handleSubmit}>

          <label htmlFor="email">Email</label>
          <input
            type={"email"}
            id="email"
            name="email"
            className="mt-1 w-full bg-slate-200 px-2 py-1 rounded focus-within:outline-blue-300"
            value={data.email}
            onChange={handleOnChange}
          />

          <label htmlFor="password">Password</label>
          <div className="flex px-2 py-1 bg-slate-200 rounded mt-1 mb-2 focus-within:outline focus-within:outline-blue-300">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              className="w-full bg-slate-200 border-none outline-none"
              value={data.password}
              onChange={handleOnChange}
            />
            <span className="flex text-x1" onClick={handleShowPassword}>
              {showPassword ? <BiShow /> : <BiHide />}
            </span>
          </div>

          <button className="w-full max-w-[150px] m-auto bg-red-500 hover:bg-red-600 cursor-pointer text-white text-x1 font-medium text-center py-1 rounded-full mt-4">
            Login
          </button>
        </form>
        <p className="text-left text-sm mt-2">
          Don't have account ?
          <Link to={"/signup"} className="text-red-500 underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login