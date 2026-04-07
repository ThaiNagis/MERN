import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cột 1: Thông tin cửa hàng */}
          <div>
            <h3 className="text-lg font-semibold mb-3">AMIT SHOP</h3>
            <p className="text-gray-400">
              Cửa hàng trực tuyến cung cấp các sản phẩm chất lượng cao với giá tốt nhất.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-gray-400 hover:text-white">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="text-gray-400 hover:text-white">
                  Đơn hàng của tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Liên hệ */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Liên hệ</h3>
            <p className="text-gray-400">Email: support@amitshop.com</p>
            <p className="text-gray-400">Điện thoại: +84 123 456 789</p>
            <div className="flex space-x-4 mt-3">
              <a href="#" className="text-gray-400 hover:text-white">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M24 4.56v14.88A4.56 4.56 0 0 1 19.44 24H4.56A4.56 4.56 0 0 1 0 19.44V4.56A4.56 4.56 0 0 1 4.56 0h14.88A4.56 4.56 0 0 1 24 4.56zM8.53 19.44h2.88v-7.92h2.04l.36-2.52h-2.4V7.32c0-.72.24-1.2 1.2-1.2h1.32V4.2c-.24 0-.96-.12-1.8-.12-1.8 0-3 1.08-3 3.12V9H7.33v2.52h1.8v7.92z" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2.04c-5.52 0-10 4.48-10 10 0 4.44 2.88 8.2 6.88 9.52.48.08.64-.2.64-.44v-1.68c-2.8.6-3.4-1.36-3.4-1.36-.48-1.2-1.16-1.52-1.16-1.52-.96-.64.08-.64.08-.64 1.04.08 1.6 1.08 1.6 1.08.92 1.6 2.4 1.12 3 0.84.08-.64.36-1.08.64-1.32-2.24-.24-4.6-1.12-4.6-5 0-1.12.4-2.04 1.04-2.76-.12-.24-.48-1.16.08-2.4 0 0 .8-.24 2.64 1 1.52-.4 3.16-.6 4.8-.6 1.64 0 3.28.2 4.8.6 1.84-1.24 2.64-1 2.64-1 .56 1.24.2 2.16.08 2.4.64.72 1.04 1.64 1.04 2.76 0 3.88-2.36 4.76-4.6 5 0.36.24.56.92.56 1.84v2.76c0 .24.16.52.64.44A10 10 0 0 0 22 12.04c0-5.52-4.48-10-10-10z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 text-center">
          <p className="text-gray-400">
            © 2025 AMIT SHOP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;