import React from "react";
import { useNavigate } from "react-router-dom"

const About = () => {
  const navigate = useNavigate()
  return (
    <div className="relative min-h-screen bg-gray-50 flex flex-col items-center py-10 px-6">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-20" 
           style={{ backgroundImage: "url('https://source.unsplash.com/1600x900/?coffee,shop')" }}>
      </div>

      {/* Main Content */}
      <div className="relative bg-white bg-opacity-95 p-8 md:p-12 rounded-xl shadow-lg max-w-4xl text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">☕ Về Chúng Tôi</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Chào mừng bạn đến với <strong>Amit Coffee</strong> – không gian nơi bạn tận hưởng những ly cà phê thơm ngon 
          và những khoảnh khắc thư giãn tuyệt vời. Chúng tôi cam kết mang đến cho khách hàng những sản phẩm chất lượng 
          nhất cùng dịch vụ tận tâm, chu đáo.
        </p>

        {/* Mission & Vision */}
        <div className="mt-10 space-y-8">
          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">🎯 Sứ Mệnh</h2>
            <p className="text-gray-600">
              Định hình phong cách thưởng thức cà phê mới – nơi chất lượng và sự hài lòng của khách hàng luôn được đặt lên hàng đầu.
            </p>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">🌟 Tầm Nhìn</h2>
            <p className="text-gray-600">
              Trở thành thương hiệu cà phê đáng tin cậy, được yêu thích không chỉ trong nước mà còn trên thị trường quốc tế.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800">💡 Giá Trị Cốt Lõi</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-700">✅ Chất Lượng</h3>
              <p className="text-gray-600">Chúng tôi cam kết sử dụng những nguyên liệu tốt nhất để mang đến trải nghiệm tuyệt vời.</p>
            </div>
            <div className="p-6 bg-white border rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-700">🤝 Tận Tâm</h3>
              <p className="text-gray-600">Sự hài lòng của khách hàng là ưu tiên số một, chúng tôi luôn sẵn sàng phục vụ bạn.</p>
            </div>
            <div className="p-6 bg-white border rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-700">🌱 Bền Vững</h3>
              <p className="text-gray-600">Chúng tôi hướng đến mô hình kinh doanh thân thiện với môi trường và cộng đồng.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800">📍 Ghé thăm cửa hàng của chúng tôi ngay hôm nay!</h2>
          <p className="text-gray-600 mt-3">Chúng tôi luôn sẵn sàng chào đón bạn!</p>
          <button onClick={() => navigate("/contact")} className="mt-4 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition">
            Liên Hệ Ngay
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
