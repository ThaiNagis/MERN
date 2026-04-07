import React, { useState, useRef } from 'react'; // Thêm useRef
import { BsCloudUpload } from "react-icons/bs";
import { ImagetoBase64 } from '../utility/ImagetoBase64';
import { toast } from "react-hot-toast";

const Newproduct = () => {
  const [data, setData] = useState({
    name: "",
    category: "",
    image: "",
    price: "",
    description: ""
  });

  const fileInputRef = useRef(null); // Khai báo fileInputRef

  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (e) => {
    const imageData = await ImagetoBase64(e.target.files[0]);
    setData((prev) => ({ ...prev, image: imageData }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(data);

    const { name, image, category, price } = data;

    if (name && image && category && price) {
      try {
        const fetchData = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/uploadProduct`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(data),
        });

        const fetchRes = await fetchData.json();
        console.log(fetchRes);
        toast(fetchRes.message);

        // Reset form fields after successful submission
        setData({
          name: "",
          category: "",
          image: "",
          price: "",
          description: "",
        });

        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = ""; // Reset giá trị file input
        }
      } catch (error) {
        console.error("Error:", error);
        toast("Có lỗi xảy ra khi gửi dữ liệu");
      }
    } else {
      toast("Vui lòng nhập đầy đủ");
    }
  };

  return (
    <div className="flex items-center justify-center h-auto py-10 bg-gray-100">
      <form className="m-auto w-full max-w-md shadow flex flex-col p-3 bg-white" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          className="bg-slate-200 p-1 my-1"
          value={data.name}
          onChange={handleOnchange}
        />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          className="bg-slate-200 p-1 my-1"
          value={data.category}
          onChange={handleOnchange}
        >
          <option value="other">Select category</option>
          <option value="fruits">Trái cây</option>
          <option value="vegetable">Rau củ</option>
          <option value="icream">Kem lạnh</option>
          <option value="dosa">Dosa</option>
          <option value="pizza">Pizza</option>
          <option value="cake">Bánh ngọt</option>
          <option value="berger">Berger</option>
          <option value="Rice">Gạo</option>
          <option value="Meat">Thịt</option>
        </select>

        <label htmlFor="image">
          Image
          <div className="h-40 w-full bg-slate-200 rounded flex items-center justify-center">
            {data.image ? (
              <img src={data.image} className="h-full" alt="Uploaded" />
            ) : (
              <span className="text-5xl">
                <BsCloudUpload />
              </span>
            )}
          </div>
          <input
            id="image"
            type="file"
            accept="image/*"
            name="image"
            onChange={uploadImage}
            className="hidden"
            ref={fileInputRef} // Gán ref cho file input
          />
        </label>

        <label htmlFor="price" className="my-1">
          Price
        </label>
        <input
          type="text"
          id="price"
          name="price"
          className="bg-slate-200 p-1 my-1"
          value={data.price}
          onChange={handleOnchange}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={2}
          className="bg-slate-200 p-1 my-1 resize-none"
          value={data.description}
          onChange={handleOnchange}
        ></textarea>

        <button className="bg-red-500 hover:bg-red-600 text-white text-lg font-medium my-2 drop-shadow">
          Save
        </button>
      </form>
    </div>
  );
};

export default Newproduct;