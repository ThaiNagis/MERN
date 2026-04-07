import React, { useEffect, useRef, useState } from "react";
import HomeCard from "../component/HomeCard";
import { useSelector } from "react-redux";
import CardFeature from "../component/CardFeature";
import { GrPrevious } from "react-icons/gr";
import { GrNext } from "react-icons/gr";
import FilterProduct from "../component/FilterProduct";
import AllProduct from "../component/AllProduct";

const Home = () => {
  const productData = useSelector((state) => state.product.productList);
  //console.log(productData);
  const homeProductCardList = productData.slice(1, 5);
  const homeProductCartListVegetables = productData.filter(
    (el) => el.category === "vegetable",
    [] // dư thừa
  );
  //console.log(homeProductCartListVegetables);
  const loadingArray = new Array(4).fill(null);
  const loadingArrayFeature = new Array(10).fill(null);

  const slideProductRef = useRef();
  const nextProduct = () => {
    slideProductRef.current.scrollLeft += 200;
  };

  const preveProduct = () => {
    slideProductRef.current.scrollLeft -= 200;
  };

  return (
    <div className="p-2 md:p-4 ">
      <div className="md:flex gap-4 py-2">
        {/* phan gioithieu trang web */}
        <div className="md:w-1/2">
          <div className="flex items-center gap-2 bg-slate-300 w-fit px-3 py-1 rounded-full">
            <p className="text-sm font-medium text-slate-900 whitespace-nowrap">
              Giao hàng siêu tốc
            </p>
            <img
              src="https://png.pngtree.com/png-clipart/20230131/ourmid/pngtree-fast-delivery-png-image_6576285.png"
              className="h-6 w-auto object-contain"
            />
          </div>

          <h2 className="text-4xl md:text-7xl font-bold py-3 ">
            Giao Hàng Nhanh
            <span className="text-red-600 text"> Đến Tận Nhà</span>
          </h2>
          <p className="py-3 text-base">
            Lorem Ipsum chỉ đơn giản là văn bản giả của ngành in ấn và sắp chữ.
            Lorem Ipsum đã trở thành văn bản giả tiêu chuẩn của ngành kể từ
            những năm 1500, khi một nhà in không xác định lấy một bản in và xáo
            trộn nó để tạo thành một cuốn sách mẫu. Nó đã tồn tại không chỉ năm
            thế kỷ mà còn là bước nhảy vọt trong lĩnh vực sắp chữ điện tử, về cơ
            bản vẫn không thay đổi
          </p>
          <button className="front-bold bg-red-500 text-slate-200 px-4 py-2 rounded-md">
            Order Now
          </button>
        </div>
        
        
        {/* phan hien thi san pham */}
        <div className="md:w-1/2 flex flex-wrap gap-3 gap-5 p-4 justify-center">
          {homeProductCardList[0]
            ? homeProductCardList.map((el) => {
                return (
                  <HomeCard
                    key={el._id} // Thêm key vào đây
                    id={el._id}
                    image={el.image}
                    name={el.name}
                    price={el.price}
                    category={el.category}
                  />
                );
              })
            : loadingArray.map((el, index) => {
                return <HomeCard key={index+"loading"} loading={"Loading..."} />;
              })}
        </div>
      </div>

      <div>
        <div className="flex w-full items-center">
          <h2 className="font-bold text-2xl text-slate-800 mb-4">
            Rau củ tươi
          </h2>
          <div className="ml-auto flex gap-4">
            <button
              onClick={preveProduct}
              className="bg-slate-300 hover:bg-slate-400 text-lg p-1 rounded"
            >
              <GrPrevious />
            </button>
            <button
              onClick={nextProduct}
              className="bg-slate-300 hover:bg-slate-400 text-lg p-1 rounded"
            >
              <GrNext />
            </button>
          </div>
        </div>

        

        <div
          className="flex gap-5 overflow-scroll scrollbar-none scroll-smooth transition-all"
          ref={slideProductRef}
        >
          
          {homeProductCartListVegetables[0]
            ? homeProductCartListVegetables.map((el) => {
                console.log("Price of product:", el.price); // Kiểm tra giá trị price
                return (
                  <CardFeature
                    key={el._id+"vegetable"}
                    id={el._id}
                    name={el.name}
                    category={el.category}
                    price={el.price}
                    image={el.image}
                  />
                );
              })
            : loadingArrayFeature.map((el, index) => (
                <CardFeature key={index+"cartLoading"} loading="Loading..."/>
              ))}
        </div>
      </div>

      <AllProduct heading={"Danh mục sản phẩm"} />
    </div>
  );
};

export default Home;

// homeProductCardList[0] && homeProductCardList.map(el=>{
//   return(
//     <HomeCard
//       image={el.image}
//       name={el.name}
//       price={el.price}
//       category={el.category}
//     />
//   )
// })
