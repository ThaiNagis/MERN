// import React from 'react'

// const HomeCard = (name, image, category, price) => {
//   return (
//     <div className='bg-slate-300 p-2'>
//         <div className='w-40'>
//             <img src={image} className='h-full w-full' />
//         </div>

//     </div>
//   )
// }

// export default HomeCard

import React from "react";
import { Link } from "react-router-dom";


const HomeCard = ({ name, image, category, price,loading,id}) => {
  // Fix: sử dụng destructuring
  return (
    <div className="bg-white p-2 rounded min-w-[150px]">
      {name ? (
        <>
        <Link
            to={`/menu/${id}`}
            onClick={() => window.scrollTo({ top: "0", behavior: "smooth" })}
          >
          <div className="w-40 min-h-[150px]">
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="font-semibold text-slate-600 text-center capitalize text-lg">
            {name}
          </h3>
          <p className=" text-slate-500 font-medium">{category}</p>
          <p className=" font-bold">
            {" "}
            <span>{price}.000 </span>
            <span className="text-red-500">VND</span>
          </p>
          </Link>
        </>
      )
      :(
        <div className="flex justify-center items-center h-full">
          <p>{loading}</p> 

        </div>
      )
    }
    </div>
  );
};

export default HomeCard;
