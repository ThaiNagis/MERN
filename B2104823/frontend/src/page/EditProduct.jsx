import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { ImagetoBase64 } from "../utility/ImagetoBase64";
import { useDispatch } from "react-redux";
import { updateProductInStore, setDataProduct } from '../redux/productSlide'

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const productList = useSelector((state) => state.product.productList);
  const product = productList.find((p) => p._id === id);

  const [data, setData] = useState({
    name: product?.name || "",
    category: product?.category || "",
    image: product?.image || "",
    price: product?.price || "",
    description: product?.description || "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (e) => {
    const imageData = await ImagetoBase64(e.target.files[0]);
    setData((prev) => ({ ...prev, image: imageData }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, image, category, price } = data;

    if (name && image && category && price) {
      try {
        const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/product/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
        const resData = await res.json();
        toast(resData.message);
        if (res.ok) {
          // ✅ Dispatch cập nhật Redux store
          dispatch(updateProductInStore(resData.data));
          navigate("/manage-products");
        }
        //navigate("/manage-products");
      } catch (error) {
        toast("Cập nhật sản phẩm thất bại");
      }
    } else {
      toast("Vui lòng nhập đầy đủ thông tin");
    }
  };

  return (
    <div className="flex items-center justify-center h-auto py-10 bg-gray-100">
      <form
        className="m-auto w-full max-w-md shadow flex flex-col p-3 bg-white"
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Tên sản phẩm</label>
        <input
          type="text"
          id="name"
          name="name"
          className="bg-slate-200 p-1 my-1"
          value={data.name}
          onChange={handleOnChange}
        />

        <label htmlFor="category">Danh mục</label>
        <select
          id="category"
          name="category"
          className="bg-slate-200 p-1 my-1"
          value={data.category}
          onChange={handleOnChange}
        >
          <option value="other">Chọn danh mục</option>
          <option value="fruits">Trái cây</option>
          <option value="vegetable">Rau củ</option>
          <option value="icream">Kem</option>
          <option value="dosa">Dosa</option>
          <option value="pizza">Pizza</option>
          <option value="cake">Bánh</option>
          <option value="berger">Burger</option>
        </select>

        <label htmlFor="image">
          Hình ảnh
          <div className="h-40 w-full bg-slate-200 rounded flex items-center justify-center">
            {data.image ? (
              <img src={data.image} className="h-full" alt="Uploaded" />
            ) : (
              <span className="text-5xl">📷</span>
            )}
          </div>
          <input
            id="image"
            type="file"
            accept="image/*"
            name="image"
            onChange={uploadImage}
            className="hidden"
          />
        </label>

        <label htmlFor="price" className="my-1">
          Giá
        </label>
        <input
          type="text"
          id="price"
          name="price"
          className="bg-slate-200 p-1 my-1"
          value={data.price}
          onChange={handleOnChange}
        />

        <label htmlFor="description">Mô tả</label>
        <textarea
          id="description"
          name="description"
          rows={2}
          className="bg-slate-200 p-1 my-1 resize-none"
          value={data.description}
          onChange={handleOnChange}
        ></textarea>

        <button className="bg-red-500 hover:bg-red-600 text-white text-lg font-medium my-2 drop-shadow">
          Cập nhật
        </button>
      </form>
    </div>
  );
};

export default EditProduct;