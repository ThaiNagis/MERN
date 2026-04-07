import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      {/* Title */}
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">📩 Liên Hệ</h1>
      <p className="text-lg text-gray-600 mb-10 text-center max-w-2xl">
        Nếu bạn có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ với chúng tôi. Đội
        ngũ hỗ trợ luôn sẵn sàng giúp đỡ bạn!
      </p>

      {/* Contact Information */}
      <div className="grid md:grid-cols-3 gap-6 text-center w-full max-w-4xl">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <FaPhoneAlt className="text-blue-500 text-4xl mx-auto mb-3" />
          <h2 className="text-xl font-semibold">Điện thoại</h2>
          <p className="text-gray-600">+84 123 456 789</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <FaEnvelope className="text-red-500 text-4xl mx-auto mb-3" />
          <h2 className="text-xl font-semibold">Email</h2>
          <p className="text-gray-600">nagisshopfoodandfruit@gmail.com</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <FaMapMarkerAlt className="text-green-500 text-4xl mx-auto mb-3" />
          <h2 className="text-xl font-semibold">Địa chỉ</h2>
          <p className="text-gray-600">đường 3/2, TP. Cần thơ</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white p-8 mt-10 rounded-lg shadow-md w-full max-w-3xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          📝 Gửi Tin Nhắn
        </h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Tên của bạn"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Email của bạn"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Nội dung tin nhắn"
            rows="4"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 font-semibold rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Gửi Tin Nhắn
          </button>
        </form>
      </div>

      {/* Google Maps */}
      <div className="mt-10 w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          📍 Vị Trí Cửa Hàng
        </h2>
        <iframe
          className="w-full h-64 rounded-lg shadow-md"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3926.268669366701!2d105.76890277488982!3d10.031146990055194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0890dfb90d1e3%3A0x697df0ba8b3e51ac!2zQ8O0bmcgVHkgVGjhuqFvIFRow6BuaCBUaOG6rW4gQ-G7lSBj4bqnbiBUaOG7iyAoVElUVCAtIENVTik!5e0!3m2!1svi!2s!4v1710152436789!5m2!1svi!2s"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
