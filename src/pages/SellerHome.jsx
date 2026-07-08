// src/pages/SellerHome.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { getAllSellers } from '../services/indexedDB';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SellerHome = () => {
  const navigate = useNavigate();
  const { seller, logout } = useSeller();

  // Real Data States
  const [pendingOrders, setPendingOrders] = useState(0);
  const [outOfStock, setOutOfStock] = useState(0);
  const [lowStock, setLowStock] = useState(0);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [loading, setLoading] = useState(true);

  // Sales Data for Graph
  const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    loadSellerData();
  }, [seller]);

  const loadSellerData = async () => {
    setLoading(true);
    try {
      const allSellers = await getAllSellers();
      const currentSeller = allSellers.find(s => s.id === seller?.id);

      if (currentSeller) {
        const sellerProducts = currentSeller.products || [];
        const orders = currentSeller.orders || [];

        setTotalProducts(sellerProducts.length);
        setTotalOrders(orders.length);
        setOutOfStock(sellerProducts.filter(p => p.stock === 0).length);
        setLowStock(sellerProducts.filter(p => p.stock > 0 && p.stock <= 5).length);

        const revenue = orders.reduce((sum, order) => sum + (order.amount || 0), 0);
        setTotalRevenue(revenue);

        const pending = orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
        setPendingOrders(pending);

        const last7Days = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          const daySales = orders
            .filter(o => o.date === dateStr)
            .reduce((sum, o) => sum + (o.amount || 0), 0);
          last7Days.push({ date: dateStr, sales: daySales });
        }
        setSalesData(last7Days);
      } else {
        resetToDefaults();
      }
    } catch (error) {
      console.error('Error loading seller data:', error);
      resetToDefaults();
    } finally {
      setLoading(false);
    }
  };

  const resetToDefaults = () => {
    setTotalProducts(0);
    setTotalOrders(0);
    setOutOfStock(0);
    setLowStock(0);
    setTotalRevenue(0);
    setPendingOrders(0);
    setSalesData(generateDefaultSalesData());
  };

  const generateDefaultSalesData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      data.push({
        date: dateStr,
        sales: Math.floor(Math.random() * 20000) + 5000
      });
    }
    return data;
  };

  const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
  const today = new Date().toISOString().split('T')[0];
  const todaySales = salesData.find(d => d.date === today)?.sales || 0;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const handleLogout = () => {
    logout();
    navigate('/seller/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-400"></div>
      </div>
    );
  }

  const sellerName = seller?.fullName?.split(' ')[0] || seller?.businessName || 'Seller';

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-sm border-r border-gray-200 z-10 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-orange-600 tracking-tight">Velora Hub</h1>
            <p className="text-xs text-gray-500 mt-0.5">Seller Central</p>
            {seller && (
              <div className="mt-3 px-2.5 py-1.5 bg-gray-100 rounded-lg inline-block">
                <p className="text-xs text-gray-700 font-medium">
                  Welcome, {sellerName}!
                </p>
              </div>
            )}
          </div>

          <nav className="p-4 space-y-1">
            <button
              onClick={() => navigate('/seller/home')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium bg-gray-100 text-gray-800 transition"
            >
              Home
            </button>

            <button
              onClick={() => navigate('/seller/dashboard')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Overview
            </button>

            <button
              onClick={() => navigate('/seller/products')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Products
            </button>

            <button
              onClick={() => navigate('/seller/claim')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-800 transition"
            >
              Claim
            </button>
<button 
    onClick={() => navigate('/seller/promotion')} 
    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-800 transition"
  >
    Promotion
  </button>
            <button
              onClick={() => navigate('/seller/add-product')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Add Product
            </button>

            <button
              onClick={() => navigate('/seller/catalog')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Catalog Upload
            </button>
          </nav>
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1 min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-800">Workspace Portal</h1>
              <p className="text-xs text-gray-500 mt-0.5">Manage and scale your business dashboard</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition relative">
                {pendingOrders > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gray-600 rounded-full"></span>
                )}
              </button>
              <div className="h-6 w-px bg-gray-200 mx-1"></div>
              <button
                onClick={() => navigate('/seller/dashboard')}
                className="text-sm font-medium bg-gray-800 text-white hover:bg-gray-700 px-4 py-2 rounded-xl shadow-sm transition"
              >
                View Analytics
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-8 space-y-6 max-w-7xl mx-auto">

          {/* Welcome Banner */}
          <div className="bg-gray-800 rounded-2xl p-8 text-white shadow-sm relative overflow-hidden">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 -skew-x-12 translate-x-12 pointer-events-none"></div>
            <h2 className="text-2xl font-bold tracking-tight">
              Welcome back, {sellerName}!
            </h2>
            <p className="text-gray-300 mt-1.5 text-sm max-w-2xl">
              Your store is performing well. You currently manage <span className="font-semibold text-white">{totalProducts} products</span>, processed <span className="font-semibold text-white">{totalOrders} total orders</span>, and generated a lifecycle revenue of <span className="font-semibold text-white">₹{totalRevenue.toLocaleString()}</span>.
            </p>
          </div>

          {/* Sales Graph Container */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Sales Overview</h2>
                <p className="text-xs text-gray-500">7-day visual transaction analytics</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl">
                <span className="text-xs text-gray-500 block font-medium">TOTAL WEEKLY REVENUE</span>
                <span className="text-lg font-bold text-gray-800">₹{totalSales.toLocaleString()}</span>
              </div>
            </div>

            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4b5563" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#4b5563" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#f3f4f6" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: '#9ca3af', fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                    tickFormatter={(date) => formatDate(date)}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#9ca3af', fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => value >= 1000 ? value / 1000 + 'k' : value}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #f3f4f6',
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)',
                      fontSize: '12px',
                      padding: '10px 14px'
                    }}
                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Sales Generated']}
                    labelFormatter={(date) => formatDate(date)}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#4b5563"
                    fill="url(#colorSales)"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#4b5563', stroke: 'white', strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Today's Sales Highlight */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="border border-gray-200 rounded-xl p-4 bg-white flex flex-col justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Today's Sales ({formatDate(today)})</span>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl font-bold text-gray-800">₹{todaySales.toLocaleString()}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${todaySales > 0 ? 'bg-gray-100 text-gray-700' : 'bg-gray-50 text-gray-500'}`}>
                    {todaySales > 0 ? 'Active' : 'No sales yet'}
                  </span>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-4 bg-white flex flex-col justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">Live Catalog Status</span>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl font-bold text-gray-800">{totalProducts} <span className="text-xs text-gray-500 font-normal">SKUs</span></span>
                  <span className="text-xs font-semibold bg-gray-100 px-2.5 py-1 rounded-lg">
                    System Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actionable To-Do List Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              onClick={() => navigate('/seller/dashboard')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:border-gray-400 hover:shadow-md transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800 tracking-tight">{pendingOrders}</p>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">Pending Orders</p>
                </div>
              </div>
              <div className="mt-4 text-xs font-semibold flex items-center gap-1 text-gray-600">
                View Queue →
              </div>
            </div>
            <div onClick={() => navigate('/seller/products')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:border-gray-400 hover:shadow-md transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800 tracking-tight">{totalProducts}</p>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">Total Inventory</p>
                </div>
              </div>
              <div className="mt-4 text-xs font-semibold flex items-center gap-1 text-gray-600">
                Manage Stock →
              </div>
            </div>

            <div
              onClick={() => navigate('/seller/products')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:border-gray-400 hover:shadow-md transition cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800 tracking-tight">{outOfStock}</p>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">Out of Stock</p>
                </div>

              </div>
              <div className="mt-4 text-xs font-semibold flex items-center gap-1 text-gray-600">
                Restock Urgent →
              </div>
            </div>

            <div
              onClick={() => navigate('/seller/products')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:border-gray-400 hover:shadow-md transition cursor-pointer group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800 tracking-tight">{lowStock}</p>
                  <p className="text-xs font-medium text-gray-500 mt-0.5">Low Stock Warning</p>
                </div>

              </div>
              <div className="mt-4 text-xs font-semibold flex items-center gap-1 text-gray-600">
                Review Thresholds →
              </div>
            </div>
          </div>

          {/* Business Insights & Metrics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Performance Metrics</h3>
                <p className="text-xs text-gray-500">Real-time indicators of business operations</p>
              </div>
              <button
                onClick={() => navigate('/seller/dashboard')}
                className="text-sm text-gray-600 font-semibold hover:text-gray-800 transition"
              >
                Detailed Statistics
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Product Catalog Health</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">{totalProducts} Items</p>
                  </div>
                  <span className="text-xs text-gray-600 bg-gray-200 font-medium px-2.5 py-1 rounded-lg">
                    Active Listings
                  </span>
                </div>
                <div className="mt-4 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gray-600 rounded-full"></div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross Revenue Analytics</p>
                    <p className="text-2xl font-bold text-gray-800 mt-1">₹{totalRevenue.toLocaleString()}</p>
                  </div>
                  <span className="text-xs text-gray-700 bg-gray-200 font-semibold px-2.5 py-1 rounded-lg">
                    Net Positive
                  </span>
                </div>
                <div className="mt-4 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full w-5/6 bg-gray-600 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Stock Status Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-800">Stock Status Summary</h3>
              <p className="text-xs text-gray-500 mt-0.5">Quick distribution of active warehouse stock variants</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase">Products cataloged</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{totalProducts}</p>
                <p className="text-xs text-gray-500 mt-1">Total items registered</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase">In Stock listings</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{totalProducts - outOfStock}</p>
                <p className="text-xs text-gray-500 mt-1">Available for buyers</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-200">
                <p className="text-xs font-medium text-gray-500 uppercase">Out of Stock SKU</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{outOfStock}</p>
                <p className="text-xs text-gray-500 mt-1">Requires immediate order</p>
              </div>
            </div>
          </div>

          {/* Warehouse & Dispatch Control */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between group hover:border-gray-400 transition cursor-pointer">
              <div className="flex items-center gap-4">

                <div>
                  <h4 className="font-bold text-gray-800">Dispatch Performance</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Review transit delays, tracking IDs and processing metrics</p>
                </div>
              </div>
              <span className="text-gray-400 group-hover:text-gray-600 transition">→</span>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center justify-between group hover:border-gray-400 transition cursor-pointer">
              <div className="flex items-center gap-4">

                <div>
                  <h4 className="font-bold text-gray-800">Warehouse Fulfillment</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Track location metrics, shelf allocation and shipping updates</p>
                </div>
              </div>
              <span className="text-gray-400 group-hover:text-gray-600 transition">→</span>
            </div>
          </div>

          {/* Bottom Quick Operations Action Toolbar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              onClick={() => navigate('/seller/products')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 text-center hover:border-gray-400 hover:shadow-md transition cursor-pointer"
            >
              <p className="text-sm font-semibold text-gray-800">Operational Database</p>
              <p className="text-xs text-gray-500 font-medium mt-1">Products Hub ({totalProducts} active)</p>
            </div>
            <div
              onClick={() => navigate('/seller/dashboard')}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 text-center hover:border-gray-400 hover:shadow-md transition cursor-pointer"
            >
              <p className="text-sm font-semibold text-gray-800">Critical Notifications</p>
              <p className="text-xs text-gray-500 font-medium mt-1">{pendingOrders} critical orders pending</p>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 text-center hover:border-gray-400 hover:shadow-md transition cursor-pointer">
              <p className="text-sm font-semibold text-gray-800">Smart Barcoded Packaging</p>
              <p className="text-xs text-gray-500 font-medium mt-1">0 Active Logistic Disputes</p>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default SellerHome;