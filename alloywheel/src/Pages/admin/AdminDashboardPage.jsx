import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  FaUsers,
  FaBoxes,
  FaShoppingCart,
  FaRupeeSign,
  FaSync,
  FaSignOutAlt,
  FaFileExport,
} from "react-icons/fa";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { adminService } from "../../services/adminService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockProducts: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [salesChartData, setSalesChartData] = useState(null);
  const [categoryChartData, setCategoryChartData] = useState(null);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  // Chart options configuration
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            let label = context.dataset.label || "";
            if (label) label += ": ";
            if (context.parsed.y !== undefined) {
              label += new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
              }).format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  // Fetch with retry logic
  const fetchDashboardData = useCallback(async (showToast = false, retryCount = 0) => {
    try {
      const res = await adminService.getDashboardStats();

      // Handle different API formats safely
      const data = res?.data?.data || res?.data || {};

      setStats({
        totalUsers: data.totalUsers || 0,
        totalProducts: data.totalProducts || 0,
        totalOrders: data.totalOrders || 0,
        totalRevenue: data.totalRevenue || 0,
        lowStockProducts: data.lowStockProducts || 0,
      });

      setRecentOrders(data.recentOrders || []);
      setSalesChartData(data.salesData || null);
      setCategoryChartData(data.categoryData || null);

      if (showToast) toast.success("Dashboard refreshed!");
    } catch (err) {
      if (retryCount < 3) {
        setTimeout(() => fetchDashboardData(showToast, retryCount + 1), 2000);
        toast.error(`Retrying... (${retryCount + 1}/3)`);
      } else {
        console.error(err);
        toast.error("Failed to load dashboard after 3 attempts");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    fetchDashboardData();

    const interval = setInterval(() => {
      if (!refreshing) {
        fetchDashboardData();
      }
    }, 300000); // 5 minutes

    return () => clearInterval(interval);
  }, [fetchDashboardData, refreshing]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData(true);
  };

  // Export to CSV function
  const exportToCSV = () => {
    if (recentOrders.length === 0) {
      toast.error("No orders to export");
      return;
    }

    const headers = ["Order ID", "User", "Amount", "Status"];
    const rows = recentOrders.map((order) => [
      order._id,
      order.user?.name || "Guest",
      order.totalPrice || 0,
      order.orderStatus,
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-${new Date().toISOString().slice(0, 19)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export complete!");
  };

  // SAFE values for stat cards
  const statCards = useMemo(
    () => [
      {
        title: "Total Users",
        value: (stats.totalUsers || 0).toLocaleString(),
        icon: <FaUsers />,
        color: "bg-blue-500",
      },
      {
        title: "Total Products",
        value: (stats.totalProducts || 0).toLocaleString(),
        icon: <FaBoxes />,
        color: "bg-green-500",
      },
      {
        title: "Total Orders",
        value: (stats.totalOrders || 0).toLocaleString(),
        icon: <FaShoppingCart />,
        color: "bg-purple-500",
      },
      {
        title: "Revenue",
        value: `₹${(stats.totalRevenue || 0).toLocaleString()}`,
        icon: <FaRupeeSign />,
        color: "bg-red-500",
      },
    ],
    [stats]
  );

  // Default fallback charts
  const salesData = useMemo(
    () =>
      salesChartData || {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Sales",
            data: [10000, 20000, 15000, 30000, 25000, 40000],
            borderColor: "#ef4444",
            backgroundColor: "rgba(239,68,68,0.1)",
            fill: true,
            tension: 0.4,
          },
        ],
      },
    [salesChartData]
  );

  const categoryData = useMemo(
    () =>
      categoryChartData || {
        labels: ["Alloy Wheels", "Steel Wheels", "Accessories"],
        datasets: [
          {
            data: [60, 25, 15],
            backgroundColor: ["#ef4444", "#3b82f6", "#10b981"],
            borderWidth: 0,
          },
        ],
      },
    [categoryChartData]
  );

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return "text-green-600 bg-green-100";
      case "processing":
        return "text-blue-600 bg-blue-100";
      case "cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-yellow-600 bg-yellow-100";
    }
  };

  // Loading Skeleton Component
  const StatCardSkeleton = () => (
    <div className="bg-white p-4 shadow rounded animate-pulse">
      <div className="flex justify-between items-center">
        <div>
          <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
          <div className="h-6 bg-gray-200 rounded w-16"></div>
        </div>
        <div className="w-10 h-10 bg-gray-200 rounded"></div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="bg-white shadow">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-10 w-24 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-8 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <StatCardSkeleton key={i} />
            ))}
          </div>
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="col-span-2 bg-white p-4 shadow rounded h-96 animate-pulse">
              <div className="h-full bg-gray-100 rounded"></div>
            </div>
            <div className="bg-white p-4 shadow rounded h-96 animate-pulse">
              <div className="h-full bg-gray-100 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, Admin</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={exportToCSV}
                className="flex items-center gap-2 border px-3 py-2 rounded hover:bg-gray-50 transition-colors"
                disabled={recentOrders.length === 0}
              >
                <FaFileExport />
                Export CSV
              </button>

              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 border px-3 py-2 rounded hover:bg-gray-50 transition-colors"
                disabled={refreshing}
              >
                <FaSync className={refreshing ? "animate-spin" : ""} />
                {refreshing ? "Refreshing..." : "Refresh"}
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition-colors"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 shadow rounded hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <p className="text-xl font-bold">{item.value}</p>
                </div>
                <div className={`${item.color} text-white p-3 rounded-full`}>
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="col-span-2 bg-white p-4 shadow rounded">
            <h3 className="font-semibold mb-4">Sales Trend</h3>
            <div className="h-80">
              <Line data={salesData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <h3 className="font-semibold mb-4">Category Distribution</h3>
            <div className="h-80">
              <Doughnut data={categoryData} options={doughnutOptions} />
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-4 shadow rounded">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">Recent Orders</h2>
            <span className="text-sm text-gray-500">
              Total: {recentOrders.length} orders
            </span>
          </div>

          {recentOrders.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No orders found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left">Order ID</th>
                    <th className="px-4 py-2 text-left">Customer</th>
                    <th className="px-4 py-2 text-left">Amount</th>
                    <th className="px-4 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order._id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2 font-mono text-xs">
                        {order._id?.slice(-8) || "N/A"}
                      </td>
                      <td className="px-4 py-2">
                        {order.user?.name || order.user?.email || "Guest"}
                      </td>
                      <td className="px-4 py-2 font-semibold">
                        ₹{(order.totalPrice || 0).toLocaleString()}
                      </td>
                      <td className="px-4 py-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            order.orderStatus
                          )}`}
                        >
                          {order.orderStatus || "Pending"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock Warning */}
        {stats.lowStockProducts > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-medium">Warning!</span>{" "}
                  {stats.lowStockProducts} product(s) are low in stock. Please restock
                  soon.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;