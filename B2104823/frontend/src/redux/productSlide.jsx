


import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

const initialState = {
  productList: [],
  cartItem: [],
  searchResults: [],
  orders: [],
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setDataProduct: (state, action) => {
      state.productList = [...action.payload];
    },
    addCartItem: (state, action) => { //some :Kiểm tra xem có ít nhất một phần tử trong mảng thỏa mãn điều kiện nào đó
      const check = state.cartItem.some((el) => el._id === action.payload._id); // (el) : đại dien cho 1 phần tử trong []
      if (check) {
        toast("Sản phẩm đã có trong giỏ hàng");
      } else {
        toast("Sản phẩm đã được thêm thành công");
        const total = action.payload.price;
        state.cartItem = [
          ...state.cartItem, //các phần tử trước đó
          { ...action.payload, qty: 1, total: total }, //thêm vào 2 trường
        ];
      }
    },
    updateProductInStore: (state, action) => {
      const updated = action.payload;
      const index = state.productList.findIndex(p => p._id === updated._id);
      if (index !== -1) { // sản phẩm đã tìm thấy
        state.productList[index] = updated; // thay thế sản phẩm tại vị trí index củ thành sp mới
      }
    },
    deleteCartItem: (state, action) => {
      toast("Đã xóa sản phẩm");
      const index = state.cartItem.findIndex((el) => el._id === action.payload);
      state.cartItem.splice(index, 1);
    },
    increaseQty: (state, action) => {
      const index = state.cartItem.findIndex((el) => el._id === action.payload);
      let qty = state.cartItem[index].qty;
      const qtyInc = ++qty;
      state.cartItem[index].qty = qtyInc;

      const price = state.cartItem[index].price;
      const total = price * qtyInc;
      state.cartItem[index].total = total;
    },
    decreaseQty: (state, action) => {
      const index = state.cartItem.findIndex((el) => el._id === action.payload);
      let qty = state.cartItem[index].qty;
      if (qty > 1) {
        const qtyDec = --qty;
        state.cartItem[index].qty = qtyDec;
        const price = state.cartItem[index].price;
        const total = price * qtyDec;
        state.cartItem[index].total = total;
      }
    },
    setSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
    addOrder: (state, action) => {
      state.orders = [...state.orders, action.payload];
    },
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
    clearOrders: (state) => {
      state.orders = [];
    },
    clearCart: (state) => {
      state.cartItem = []; // Thêm action để làm trống giỏ hàng
    },
  },
});

export const {
  setDataProduct,
  addCartItem,
  deleteCartItem,
  increaseQty,
  decreaseQty,
  updateProductInStore,
  setSearchResults,
  addOrder,
  setOrders,
  clearOrders,
  clearCart, // Xuất action mới
} = productSlice.actions;

export default productSlice.reducer;
