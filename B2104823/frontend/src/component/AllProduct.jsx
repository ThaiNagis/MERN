import React from "react";
import FilterProduct from "./FilterProduct";
import CardFeature from "./CardFeature";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

const AllProduct = ({ heading }) => {
  const productData = useSelector((state) => state.product.productList);
  const searchResults = useSelector((state) => state.product.searchResults); // Lấy kết quả tìm kiếm

  console.log("Product List:", productData);
  console.log("Search Results:", searchResults);

  const categoryList = ["All",...new Set(productData.map((el) => el.category))];
  console.log(categoryList);

  const [filterby, setFilterBy] = useState("");
  const [dataFilter, setDataFilter] = useState([]);

  

  useEffect(() => {
    let filteredData = [];
    if (searchResults.length > 0) {
      filteredData = searchResults; // Ưu tiên hiển thị kết quả tìm kiếm
    } else if (filterby === "All" || !filterby) {
      filteredData = productData; // Hiển thị toàn bộ nếu không lọc
    } else {
      filteredData = productData.filter(
        (el) => el.category.toLowerCase() === filterby.toLowerCase()
      ); // Lọc theo danh mục
    }
    setDataFilter(filteredData);
    console.log("Updated dataFilter:", filteredData); // Debug
  }, [productData, searchResults, filterby]);

  
  const handleFilterProduct = (category) => {
   
    setFilterBy(category);
    if (category === "All") {
      setDataFilter(productData);
    } else {
      const filter = productData.filter(
        (el) => el.category.toLowerCase() === category.toLowerCase()
      );
      setDataFilter(filter);
    }
  };

  const loadingArrayFeature = new Array(10).fill(null);

  return (
    <div className="my-5">
      <h2 className="font-bold text-2xl text-slate-800 mb-4">{heading}</h2>
      <div className="flex gap-4 justify-center overfow-scroll scrollbar-none">  
       
            {categoryList.length > 0 ? (///
          categoryList.map((el) => {///
              return (
                <FilterProduct
                  key={el} // Hoặc key={el} nếu el là duy nhất
                  category={el}
                  isActive={el.toLowerCase() === filterby.toLowerCase()}
                  onClick={() => handleFilterProduct(el)}
                />
              );
            })
          ) : (
            <div className="min-h-[150px] flex justify-center items-center">
              <p>Loading...</p>
            </div>
          )
        }
      </div>

      <div className="flex flex-wrap justify-center gap-4 my-4">
        
            {dataFilter.length > 0 ? (
          dataFilter.map((el) => {
            console.log("Rendering product:", el.name, "Category:", el.category);
            return (
              <CardFeature
                key={el._id}
                id={el._id}
                image={el.image}
                name={el.name}
                category={el.category}
                price={el.price}
              />
            );
          })
        ) : (
          loadingArrayFeature.map((el, index) => (
            <CardFeature key={index + "allProduct"} loading="Loading..." />
          ))
        )}
      </div>
    </div>
  );
};

export default AllProduct;
