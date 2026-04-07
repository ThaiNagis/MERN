import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Đăng ký các thành phần của Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title, //tiêu đề
  Tooltip, // chú thích
  Legend, //chú giải
  ArcElement // Đăng ký ArcElement cho biểu đồ tròn
);

const RevenueStats = () => {
  const [revenueData, setRevenueData] = useState({ byMonth: [], byCategory: [] });
  const navigate = useNavigate();
  const userData = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);

  // Kiểm tra vai trò admin
  useEffect(() => {
    if (!userData._id) {
      toast.error("Vui lòng đăng nhập!");
      navigate("/login");
      return;
    }
    if (userData.role !== "admin") {
      toast.error("Bạn không có quyền truy cập!");
      navigate("/");
      return;
    }
  }, [userData._id, userData.role, navigate]);

  // Lấy dữ liệu doanh thu từ API
  useEffect(() => {
    const fetchRevenueStats = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_REACT_APP_SERVER_DOMAIN}/admin/revenue-stats`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const result = await response.json();
        if (result.success) {
          setRevenueData(result.data || { byMonth: [], byCategory: [] });
        } else {
          toast.error(result.message || "Không thể tải dữ liệu doanh thu");
        }
      } catch (err) {
        console.error("Error fetching revenue stats:", err);
        toast.error("Lỗi khi tải dữ liệu doanh thu!");
      } finally {
        setLoading(false);
      }
    };

    if (userData._id && userData.role === "admin") {
      fetchRevenueStats();
    }
  }, [userData._id, userData.role]);

  // Chuẩn bị dữ liệu cho biểu đồ cột (doanh thu theo tháng)
  const barChartData = {
    labels: revenueData.byMonth.map(item => item.month),
    datasets: [
      {
        label: "Doanh thu (VND)",
        data: revenueData.byMonth.map(item => item.revenue),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const barChartOptions = {
    responsive: true, // tùy chỉnh theo kích thước thiết bị
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Thống kê doanh thu theo tháng",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Doanh thu (VND)",
        },
      },
      x: {
        title: {
          display: true,
          text: "Tháng",
        },
      },
    },
  };

  // Chuẩn bị dữ liệu cho biểu đồ tròn (doanh thu theo loại sản phẩm)
  const pieChartData = {
    labels: revenueData.byCategory.map(item => item.category),
    datasets: [
      {
        label: "Doanh thu theo loại sản phẩm",
        data: revenueData.byCategory.map(item => item.revenue),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Thống kê doanh thu theo loại sản phẩm",
      },
    },
  };

  return (
    <div className="p-4 md:p-6 min-h-[calc(100vh-64px)] bg-slate-100">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-6">
        Thống kê doanh thu
      </h2>
      {loading ? (
        <div className="flex justify-center items-center">
          <p className="text-lg">Đang tải...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Biểu đồ cột: Doanh thu theo tháng */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Doanh thu theo tháng</h3>
            {revenueData.byMonth.length > 0 ? (
              <Bar data={barChartData} options={barChartOptions} />
            ) : (
              <p className="text-center text-gray-500">Chưa có dữ liệu doanh thu theo tháng.</p>
            )}
          </div>

          {/* Biểu đồ tròn: Doanh thu theo loại sản phẩm */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Doanh thu theo loại sản phẩm</h3>
            {revenueData.byCategory.length > 0 ? (
              <div className="max-w-md mx-auto">
                <Pie data={pieChartData} options={pieChartOptions} />
              </div>
            ) : (
              <p className="text-center text-gray-500">Chưa có dữ liệu doanh thu theo loại sản phẩm.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RevenueStats;