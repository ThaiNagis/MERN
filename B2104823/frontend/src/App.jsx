import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import Footer from "./component/Footer"; // Thêm import Footer
import { Outlet } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';
import { setDataProduct } from './redux/productSlide'
import { useDispatch, useSelector } from 'react-redux'

import { loginRedux } from "./redux/userSlice";
function App() {
  //const [count, setCount] = useState(0)
  const productData = useSelector((state)=> state.product)
  
  const dispatch = useDispatch()
  useEffect(()=>{
    (async()=>{
      //lay danh sach san pham tu server
      const res =await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/product`)
      const resData =await res.json()
      console.log(resData)
      //gui du lieu len redux store bang action setDataProduct
      dispatch(setDataProduct(resData))
    })()
  },[])

  useEffect(() => {
  const user = localStorage.getItem("user");
  const loginTime = localStorage.getItem("loginTime");

  if (user && loginTime) {
    const now = new Date().getTime();
    const timeDiff = now - parseInt(loginTime);

    // ✅ Kiểm tra nếu chưa quá 20 phút (20 * 60 * 1000 ms)
    if (timeDiff < 20 * 60 * 1000) {
      dispatch(loginRedux(JSON.parse(user)));
      console.log("✅ Tự động đăng nhập lại từ localStorage");
    } else {
      // Nếu quá thời gian, xóa localStorage
      localStorage.removeItem("user");
      localStorage.removeItem("loginTime");
    }
  }
}, []);
  
  return (
    
    <>
    <Toaster />
      <div>
       <Header/>
       <main className='pt-16 bg-slate-100 min-h-[calc(100vh)]'>
          <Outlet/>  </main>
       <Footer />
    </div>
    </>
  ) 
}

export default App
