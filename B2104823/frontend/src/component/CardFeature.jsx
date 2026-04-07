

import React from "react";
import { Link } from "react-router-dom";
import { addCartItem, increaseQty } from "../redux/productSlide";
import { useDispatch } from "react-redux";

const CardFeature = ({ image, name, price, category, loading, id }) => {
  const dispath = useDispatch();
  const handleAddCartProduct = (e) => {
    // e.stopPropagation()
    dispath(
      addCartItem({
        _id: id,
        name: name,
        price: price,
        category: category,
        image: image,
      })
    );
  };

  return (
    <div className="w-full min-w-[200px] max-w-[200px] bg-white hover:shadow-lg py-5 px-4 cursor-pointer mx-3 my-4 overflow-hiden">
      {image ? (
        <>
          <Link
            to={`/menu/${id}`}
            onClick={() => window.scrollTo({ top: "0", behavior: "smooth" })}
          >
            <div className="h-28 flex flex-col justify-center items-center">
              <img src={image} alt={name} className="h-full " />
            </div>

            <h3 className="font-semibold text-slate-600 text-center capitalize text-lg mt-4 whitespace-nowrap">
              {name}
            </h3>
            <p className="text-center text-slate-500 font-medium">{category}</p>
            <p className="text-center font-bold">
              <span>{price}.000 </span>
              <span className="text-red-500">VND</span>
            </p>
          </Link>
          <button
            className="bg-yellow-500 py-1 mt-2 rounded hover:bg-yellow-600 w-full"
            onClick={handleAddCartProduct}
          >
            Thêm vào Giỏ hàng
          </button>
        </>
      ) : (
        <div className="min-h-[150px] flex justify-center items-center">
          <p>{loading}</p>
        </div>
      )}
    </div>
  );
};

export default CardFeature;
