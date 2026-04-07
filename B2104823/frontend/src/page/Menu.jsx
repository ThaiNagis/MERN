


import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import AllProduct from "../component/AllProduct";
import { addCartItem } from "../redux/productSlide";

const Menu = () => {
  const { filterby } = useParams(); // Lấy tham số từ URL
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const productData = useSelector((state) => state.product.productList);
  const searchResults = useSelector((state) => state.product.searchResults);

  // Xử lý logic để hiển thị sản phẩm cụ thể hoặc kết quả tìm kiếm
  const isSearch = filterby && filterby.startsWith("search/"); 
  //Nếu có filterby VÀ filterby bắt đầu bằng "search/" → true
  // Ngược lại → false
  const queryOrId = isSearch ? decodeURIComponent(filterby.split("/")[1]) : filterby; //Nếu là tìm kiếm: Lấy phần sau "search/" và decode URI
  const productDisplay = isSearch
    ? (searchResults.length > 0 ? searchResults[0] : {}) //có kết quả lấy sp đầu tiên || {}
    : productData.find((el) => el._id === queryOrId) || {}; //tìm theo id

  const handleAddCartProduct = (e) => {
    if (productDisplay && productDisplay._id) {
      dispatch(addCartItem(productDisplay));
    }
  };

  const handleBuy = () => {
    if (productDisplay && productDisplay._id) {
      dispatch(addCartItem(productDisplay));
      navigate("/cart");
    }
  };

  return (
    <div className="p-2 md:p-4">
      {/* Chỉ hiển thị phần chi tiết sản phẩm khi không phải chế độ tìm kiếm và có productDisplay hợp lệ */}
      {!isSearch && productDisplay && productDisplay._id && (
        <div className="w-full max-w-4xl m-auto md:flex bg-white">
          <div className="max-w-sm overflow-hidden w-full p-5">
            <img
              src={productDisplay.image}
              className="hover:scale-105 transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-slate-600 capitalize text-2xl md:text-4xl">
              {productDisplay.name}
            </h3>
            <p className="text-slate-500 font-medium text-2xl">
              {productDisplay.category}
            </p>
            <p className="font-bold md:text-2xl">
              <span>{productDisplay.price}.000 </span>
              <span className="text-red-500">VND</span>
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleBuy}
                className="bg-yellow-500 py-1 mt-2 rounded hover:bg-yellow-600 min-w-[100px]"
              >
                Mua hàng
              </button>
              <button
                onClick={handleAddCartProduct}
                className="bg-yellow-500 py-1 mt-2 rounded hover:bg-yellow-600 min-w-[100px]"
              >
                Thêm vào Giỏ hàng
              </button>
            </div>
            <div>
              <p className="text-slate-600 font-medium">Chi tiết:</p>
              <p>{productDisplay.description}</p>
            </div>
          </div>
        </div>
      )}

      <AllProduct
        heading={searchResults.length > 0 ? "Kết quả tìm kiếm" : "Sản phẩm liên quan"}
      />
    </div>
  );
};

export default Menu;


// import React, { useState, useMemo, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import AllProduct from "../component/AllProduct";
// import { addCartItem } from "../redux/productSlice";

// const Menu = () => {
//   const { filterby } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const productData = useSelector((state) => state.product.productList);
//   const searchResults = useSelector((state) => state.product.searchResults);
//   const [isLoading, setIsLoading] = useState(true);
//   const [quantity, setQuantity] = useState(1);

//   useEffect(() => {
//     if (productData.length) setIsLoading(false);
//   }, [productData]);

//   const isSearch = filterby && filterby.startsWith("search/");
//   const queryOrId = isSearch ? decodeURIComponent(filterby.split("/")[1]) : filterby;

//   const productDisplay = useMemo(() => {
//     return isSearch
//       ? searchResults
//       : productData.find((el) => el._id === queryOrId) || null;
//   }, [isSearch, searchResults, productData, queryOrId]);

//   if (isLoading) {
//     return (
//       <div className="min-h-[300px] flex justify-center items-center">
//         <p>Loading...</p>
//       </div>
//     );
//   }

//   if (!isSearch && !productDisplay) {
//     return (
//       <div className="min-h-[300px] flex justify-center items-center">
//         <p>Sản phẩm không tồn tại</p>
//       </div>
//     );
//   }

//   const handleAddCartProduct = () => {
//     if (productDisplay && productDisplay._id) {
//       dispatch(addCartItem({ ...productDisplay, quantity }));
//       toast.success(`Đã thêm ${quantity} ${productDisplay.name} vào giỏ hàng!`);
//     }
//   };

//   const handleBuy = () => {
//     if (productDisplay && productDisplay._id) {
//       dispatch(addCartItem({ ...productDisplay, quantity }));
//       toast.success(`Đã thêm ${quantity} ${productDisplay.name} vào giỏ hàng!`);
//       navigate("/cart");
//     }
//   };

//   return (
//     <div className="p-2 md:p-4">
//       {!isSearch && productDisplay && productDisplay._id && (
//         <div className="w-full max-w-4xl m-auto md:flex bg-white rounded-lg shadow-md">
//           <div className="max-w-sm overflow-hidden w-full p-5">
//             <img
//               src={productDisplay.image}
//               alt={productDisplay.name}
//               className="hover:scale-105 transition-all w-full h-auto"
//             />
//           </div>
//           <div className="flex flex-col gap-3 p-5">
//             <h3 className="font-semibold text-slate-600 capitalize text-2xl md:text-4xl">
//               {productDisplay.name}
//             </h3>
//             <p className="text-slate-500 font-medium text-xl">
//               {productDisplay.category}
//             </p>
//             <p className="font-bold md:text-2xl">
//               <span>{new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(productDisplay.price)}</span>
//             </p>
//             <div className="flex items-center gap-3">
//               <input
//                 type="number"
//                 min="1"
//                 value={quantity}
//                 onChange={(e) => setQuantity(Number(e.target.value))}
//                 className="w-16 px-2 py-1 border rounded"
//                 aria-label="Số lượng sản phẩm"
//               />
//               <button
//                 onClick={handleBuy}
//                 aria-label={`Mua sản phẩm ${productDisplay.name}`}
//                 className="bg-yellow-500 py-2 px-4 rounded hover:bg-yellow-600 min-w-[100px]"
//               >
//                 Mua hàng
//               </button>
//               <button
//                 onClick={handleAddCartProduct}
//                 aria-label={`Thêm sản phẩm ${productDisplay.name} vào giỏ hàng`}
//                 className="bg-yellow-500 py-2 px-4 rounded hover:bg-yellow-600 min-w-[100px]"
//               >
//                 Thêm vào Giỏ hàng
//               </button>
//             </div>
//             <div>
//               <p className="text-slate-600 font-medium">Chi tiết:</p>
//               <p className="text-slate-700">{productDisplay.description || "Không có mô tả"}</p>
//             </div>
//           </div>
//         </div>
//       )}
//       <AllProduct
//         heading={searchResults.length > 0 ? "Kết quả tìm kiếm" : "Sản phẩm liên quan"}
//       />
//     </div>
//   );
// };

// export default React.memo(Menu);