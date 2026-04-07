import React from "react";
import { useNavigate } from "react-router-dom";

const SuccessCOD = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-md m-auto p-6 rounded-lg shadow-lg text-center">
        <div className="flex justify-center mb-4">
          <svg
            className="w-16 h-16 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
        </div>
        <p className="text-xl font-semibold text-green-700 mb-4">
          Đặt hàng thành công
        </p>
        <p className="text-gray-600 mb-6">
          Cảm ơn bạn đã đặt hàng! Đơn hàng của bạn đã được xử lý.
        </p>
        <button
          onClick={handleBackToHome}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
          Quay lại trang chủ
        </button>
      </div>
    </div>
  );
};

export default SuccessCOD;