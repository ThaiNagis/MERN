

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  image: "",
  _id: "",
  role: "customer", // Thêm trường role
  addresses: [],
  defaultAddressIndex: -1,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginRedux: (state, action) => {
      state._id = action.payload.data._id;
      state.firstName = action.payload.data.firstName;
      state.lastName = action.payload.data.lastName;
      state.email = action.payload.data.email;
      state.image = action.payload.data.image;
      state.role = action.payload.data.role || "customer"; // Lưu vai trò
      state.addresses = action.payload.data.addresses || [];
      state.defaultAddressIndex = action.payload.data.defaultAddressIndex || -1;
    },
    logoutRedux: (state) => {
      state._id = "";
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.image = "";
      state.role = "customer";
      state.addresses = [];
      state.defaultAddressIndex = -1;
    },
    updateAddresses: (state, action) => {
      state.addresses = action.payload.addresses || []; //Lấy mảng địa chỉ mới từ action.payload
      state.defaultAddressIndex = action.payload.defaultAddressIndex || -1; // xem lại
    },
    addAddress: (state, action) => {
      state.addresses.push(action.payload); //Là phần dữ liệu được gửi kèm trong action, thường chứa thông tin mà reducer sẽ sử dụng để thay đổi state
      //Trong trường hợp của reducer addAddress, action.payload là một object đại diện cho địa chỉ mới.
    },
    deleteAddress: (state, action) => {
      state.addresses.splice(action.payload, 1); //1 là số lượng cần xóa
    },
  },
});

export const { loginRedux, logoutRedux, addAddress, updateAddress, deleteAddress } = userSlice.actions;
export default userSlice.reducer;
