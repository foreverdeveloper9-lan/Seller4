// src/pages/SellerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { getAllSellers } from '../services/indexedDB';

const SellerDashboard = () => {
  const navigate = useNavigate();
  const { seller, logout } = useSeller();
  
  // Real Data States
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [rating, setRating] = useState(0);
  const [customers, setCustomers] = useState(0);

  // Load real data from IndexedDB
  useEffect(() => {
    loadDashboardData();
  }, [seller]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      if (seller?.id) {
        const allSellers = await getAllSellers();
        const currentSeller = allSellers.find(s => s.id === seller.id);
        
        if (currentSeller) {
          const products = currentSeller.products || [];
          const orders = currentSeller.orders || [];
          
          setTotalProducts(products.length);
          setTotalOrders(orders.length);
          
          const revenue = orders.reduce((sum, order) => sum + (order.amount || 0), 0);
          setTotalRevenue(revenue);
          
          const views = products.reduce((sum, p) => sum + (p.views || 0), 0);
          setTotalViews(views);
          
          const totalRatings = products.reduce((sum, p) => sum + (p.rating || 0), 0);
          const avgRating = products.length > 0 ? (totalRatings / products.length) : 0;
          setRating(Math.round(avgRating * 10) / 10);
          
          const uniqueCustomers = new Set(orders.map(o => o.customerId || o.customerEmail)).size;
          setCustomers(uniqueCustomers);
        }
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/seller/login');
  };

  const stats = [
    { title: 'Total Products', value: loading ? '...' : totalProducts },
    { title: 'Total Orders', value: loading ? '...' : totalOrders },
    { title: 'Total Revenue', value: loading ? '...' : `₹${totalRevenue.toLocaleString()}` },
    { title: 'Total Views', value: loading ? '...' : totalViews.toLocaleString() },
    { title: 'Rating', value: loading ? '...' : `${rating} / 5` },
    { title: 'Customers', value: loading ? '...' : customers },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-sm border-r border-gray-100 z-10 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Velora Hub</h1>
            <p className="text-xs text-gray-400 mt-0.5">Seller Central</p>
            {seller && (
              <div className="mt-3 px-2.5 py-1.5 bg-gray-50 rounded-lg inline-block">
                <p className="text-xs text-gray-700 font-medium">
                  Welcome, {seller.fullName?.split(' ')[0] || seller.fullName || 'Seller'}!
                </p>
              </div>
            )}
          </div>
       

<nav className="p-4 space-y-1">
  <button 
    onClick={() => navigate('/seller/home')} 
    className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
  >
    Home
  </button>
  
  <button 
    className="w-full text-left px-4 py-3 rounded-xl font-medium bg-gray-100 text-gray-900 transition"
  >
    Overview
  </button>
  
  <button 
    onClick={() => navigate('/seller/products')} 
    className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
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
    className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
  >
    Add Product
  </button>

  <button 
    onClick={() => navigate('/seller/catalog')}
    className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
  >
    Catalog Upload
  </button>
</nav>
        </div>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8 min-w-0 max-w-7xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h2>
          <p className="text-sm text-gray-500 mt-1">
            {totalProducts} products &bull; {totalOrders} orders &bull; ₹{totalRevenue.toLocaleString()} revenue
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">{stat.title}</span>
              <span className="text-xl font-bold text-gray-900 mt-2 block">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            onClick={() => navigate('/seller/products')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-gray-300 hover:shadow-md transition cursor-pointer"
          >
            <h3 className="font-bold text-gray-900">Manage Products</h3>
            <p className="text-xs text-gray-400 mt-1">
              {totalProducts} products &bull; View, edit or delete
            </p>
          </div>
          
          <div 
            onClick={() => navigate('/seller/products?action=add')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-gray-300 hover:shadow-md transition cursor-pointer"
          >
            <h3 className="font-bold text-gray-900">Add New Product</h3>
            <p className="text-xs text-gray-400 mt-1">List a new product to sell</p>
          </div>
          
          <div 
            onClick={() => navigate('/seller/profile')}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-gray-300 hover:shadow-md transition cursor-pointer"
          >
            <h3 className="font-bold text-gray-900">Profile Settings</h3>
            <p className="text-xs text-gray-400 mt-1">Update your seller profile</p>
          </div>
        </div>

        {/* Recent Activity / Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-3">Recent Orders</h4>
            {totalOrders === 0 ? (
              <p className="text-sm text-gray-400 py-2">No orders recorded yet</p>
            ) : (
              <p className="text-sm text-gray-600">
                You have <span className="font-semibold text-gray-900">{totalOrders}</span> total orders in queue.
              </p>
            )}
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-1.5">
            <h4 className="font-bold text-gray-900 mb-3">Revenue Summary</h4>
            <p className="text-sm text-gray-600">
              Total Gross Revenue: <span className="font-semibold text-gray-900">₹{totalRevenue.toLocaleString()}</span>
            </p>
            <p className="text-sm text-gray-600">
              Average Order Value: <span className="font-semibold text-gray-900">
                {totalOrders > 0 ? `₹${Math.round(totalRevenue / totalOrders).toLocaleString()}` : '₹0'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;