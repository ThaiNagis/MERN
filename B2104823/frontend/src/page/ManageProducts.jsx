import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const ManageProducts = () => {
  const productList = useSelector((state) => state.product.productList);
  const dispatch = useDispatch();

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?");
    if (!confirmed) return;
    try {
      const res = await fetch(`${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/product/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      toast(data.message);
      // Cập nhật lại danh sách sản phẩm sau khi xóa
      const updatedProducts = productList.filter((product) => product._id !== id);
      dispatch({ type: "product/setDataProduct", payload: updatedProducts });
    } catch (error) {
      toast("Xóa sản phẩm thất bại");
    }
  };

  return (
    <div className="p-2 md:p-4 min-h-[calc(100vh-64px)]">
      <h2 className="text-lg md:text-2xl font-bold text-slate-600 mb-4">
        Quản lý sản phẩm
      </h2>
      {productList.length > 0 ? (
        <div className="bg-white p-4 rounded-lg shadow-md">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-200">
                <th className="p-2 border">Hình ảnh</th>
                <th className="p-2 border">Tên</th>
                <th className="p-2 border">Danh mục</th>
                <th className="p-2 border">Giá</th>
                <th className="p-2 border">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {productList.map((product) => (
                <tr key={product._id} className="border-b">
                  <td className="p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-16 w-16 object-cover"
                    />
                  </td>
                  <td className="p-2">{product.name}</td>
                  <td className="p-2">{product.category}</td>
                  <td className="p-2">{product.price}.000 VND</td>
                  <td className="p-2 flex gap-2">
                    <Link
                      to={`/edit-product/${product._id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Chưa có sản phẩm nào.</p>
      )}
    </div>
  );
};

export default ManageProducts;