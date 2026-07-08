// 📁 File: src/pages/SellerCatalogUpload.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import {
  Plus, Upload, FileText, CheckCircle, XCircle,
  Clock, Eye, Edit2, Trash2, Search, AlertCircle,
  Download, Shield
} from 'lucide-react';

const SellerCatalogUpload = () => {
  const navigate = useNavigate();
  const { seller, logout } = useSeller();

  // ============================================
  // 📦 STATE
  // ============================================

  const [activeTab, setActiveTab] = useState('single'); // 'single' | 'bulk'
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);

  // ============================================
  // 📊 MOCK PRODUCTS DATA
  // ============================================

  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        sno: 1,
        category: 'Bluetooth Headphones & Earphones',
        fileId: '1782111678800-4425096-10310-IN',
        createdDate: '22 June 26',
        createdTime: '12:31 PM',
        products: 1,
        qcStatus: 'Draft',
        name: 'Sony WH-1000XM5',
        brand: 'Sony',
        price: 29999,
        stock: 10,
        images: [],
      },
      {
        id: 2,
        sno: 2,
        category: 'Bluetooth Headphones & Earphones',
        fileId: '1781850287821-4425096-10310-IN',
        createdDate: '19 June 26',
        createdTime: '11:54 AM',
        products: 1,
        qcStatus: 'QC Error',
        name: 'Bose QC45',
        brand: 'Bose',
        price: 24999,
        stock: 5,
        images: [],
      },
      {
        id: 3,
        sno: 3,
        category: 'Speakers',
        fileId: '1782111678802-4425096-10310-IN',
        createdDate: '21 June 26',
        createdTime: '3:45 PM',
        products: 1,
        qcStatus: 'QC Error',
        name: 'JBL Flip 6',
        brand: 'JBL',
        price: 7999,
        stock: 8,
        images: [],
      },
      {
        id: 4,
        sno: 4,
        category: 'Sarees',
        fileId: '1782111678803-4425096-10310-IN',
        createdDate: '20 June 26',
        createdTime: '9:30 AM',
        products: 1,
        qcStatus: 'QC Pass',
        name: 'Banarasi Silk Saree',
        brand: 'Meena Bazaar',
        price: 4999,
        stock: 20,
        images: [],
      },
      {
        id: 5,
        sno: 5,
        category: 'Sarees',
        fileId: '1782111678804-4425096-10310-IN',
        createdDate: '19 June 26',
        createdTime: '2:00 PM',
        products: 1,
        qcStatus: 'QC Pass',
        name: 'Kanjivaram Saree',
        brand: 'Nalli',
        price: 8999,
        stock: 12,
        images: [],
      },
      {
        id: 6,
        sno: 6,
        category: 'Men Fashion',
        fileId: '1782111678805-4425096-10310-IN',
        createdDate: '18 June 26',
        createdTime: '11:00 AM',
        products: 1,
        qcStatus: 'Draft',
        name: 'Peter England Shirt',
        brand: 'Peter England',
        price: 899,
        stock: 25,
        images: [],
      },
    ];
    setProducts(mockProducts);
  }, []);

  // ============================================
  // 📊 STATS
  // ============================================

  const stats = {
    total: products.length,
    bulk: 0,
    single: products.length,
    actionRequired: products.filter(p => p.qcStatus === 'Action Required').length,
    qcProgress: products.filter(p => p.qcStatus === 'QC in Progress').length,
    qcError: products.filter(p => p.qcStatus === 'QC Error').length,
    qcPass: products.filter(p => p.qcStatus === 'QC Pass').length,
    draft: products.filter(p => p.qcStatus === 'Draft').length,
  };

  // ============================================
  // 🔍 FILTERED PRODUCTS
  // ============================================

  const filteredProducts = products.filter(p => {
    // Status filter
    if (filterStatus !== 'all') {
      const statusMap = {
        'draft': 'Draft',
        'qc-error': 'QC Error',
        'qc-pass': 'QC Pass',
        'qc-progress': 'QC in Progress',
        'action-required': 'Action Required',
      };
      if (p.qcStatus !== statusMap[filterStatus]) return false;
    }

    // Search filter
    if (searchTerm) {
      return p.fileId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase());
    }

    return true;
  });

  // ============================================
  // 🎯 HANDLERS
  // ============================================

  const handleAddProduct = () => {
    navigate('/seller/single-upload-add', {
      state: { returnTo: '/seller/catalog' }
    });
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Draft': 'bg-gray-100 text-gray-600 border-gray-200',
      'QC Error': 'bg-red-100 text-red-600 border-red-200',
      'QC Pass': 'bg-green-100 text-green-600 border-green-200',
      'QC in Progress': 'bg-blue-100 text-blue-600 border-blue-200',
      'Action Required': 'bg-yellow-100 text-yellow-600 border-yellow-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-600 border-gray-200';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Draft': <FileText size={14} />,
      'QC Error': <XCircle size={14} />,
      'QC Pass': <CheckCircle size={14} />,
      'QC in Progress': <Clock size={14} />,
      'Action Required': <AlertCircle size={14} />,
    };
    return icons[status] || null;
  };

  // ============================================
  // 🖼️ RENDER
  // ============================================

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-sm border-r border-gray-100 z-10 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-orange-600 tracking-tight">Velora Hub</h1>
            <p className="text-xs text-gray-400 mt-0.5">Catalog Upload</p>
            {seller && (
              <div className="mt-3 px-2.5 py-1.5 bg-orange-50 rounded-lg inline-block">
                <p className="text-xs text-gray-700 font-medium">
                  Welcome, {seller.fullName?.split(' ')[0] || seller.fullName || 'Seller'}!
                </p>
              </div>
            )}
          </div>

          <nav className="p-4 space-y-1">
            <button onClick={() => navigate('/seller/home')} className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">Home</button>
            <button onClick={() => navigate('/seller/dashboard')} className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">Overview</button>
            <button onClick={() => navigate('/seller/products')} className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">Products</button>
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
            <button onClick={() => navigate('/seller/add-product')} className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition">Add Product</button>
            <button className="w-full text-left px-4 py-3 rounded-xl font-medium bg-orange-50 text-orange-600 transition">Catalog Upload</button>
          </nav>
        </div>

        <div className="p-4 border-t border-gray-100">
          <button onClick={logout} className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-6 min-w-0 max-w-7xl mx-auto space-y-4">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">Catalog Upload</h2>
            <p className="text-xs text-gray-500 mt-0.5">Manage your catalog uploads</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-xs text-gray-500 hover:text-orange-600 transition flex items-center gap-1">
              <Shield size={14} /> Need Help?
            </button>
          </div>
        </div>

        {/* Tabs: Bulk Upload | Single Upload */}
        <div className="border-b border-gray-200">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('bulk')}
              className={`py-2 text-sm font-medium border-b-2 transition ${activeTab === 'bulk'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              Bulk Uploads ({stats.bulk})
            </button>
            <button
              onClick={() => setActiveTab('single')}
              className={`py-2 text-sm font-medium border-b-2 transition ${activeTab === 'single'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              Single Uploads ({stats.single})
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <Upload size={18} className="text-orange-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-[10px] text-gray-400">Total Uploads</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Download size={18} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.bulk}</p>
              <p className="text-[10px] text-gray-400">Via Bulk Upload</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <FileText size={18} className="text-green-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">{stats.single}</p>
              <p className="text-[10px] text-gray-400">Via Single Entry</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <FilterButton label="All" count={stats.total} active={filterStatus === 'all'} onClick={() => setFilterStatus('all')} />
          <FilterButton label="Action Required" count={stats.actionRequired} active={filterStatus === 'action-required'} onClick={() => setFilterStatus('action-required')} color="yellow" />
          <FilterButton label="QC in Progress" count={stats.qcProgress} active={filterStatus === 'qc-progress'} onClick={() => setFilterStatus('qc-progress')} color="blue" />
          <FilterButton label="QC Error" count={stats.qcError} active={filterStatus === 'qc-error'} onClick={() => setFilterStatus('qc-error')} color="red" />
          <FilterButton label="QC Pass" count={stats.qcPass} active={filterStatus === 'qc-pass'} onClick={() => setFilterStatus('qc-pass')} color="green" />
          <FilterButton label="Draft" count={stats.draft} active={filterStatus === 'draft'} onClick={() => setFilterStatus('draft')} color="gray" />
        </div>

        {/* Info Banner */}
        <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 flex items-start gap-2">
          <AlertCircle size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-blue-700">
            QC (Quality-Check) error products can now be fixed as they appear.
            Try to fix QC errors faster to speed up your catalog creation process.
          </p>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="px-4 py-3 w-12">S.no</th>
                  <th className="px-4 py-3 min-w-[200px]">Category</th>
                  <th className="px-4 py-3 min-w-[180px]">File Id</th>
                  <th className="px-4 py-3 min-w-[160px]">Created Date</th>
                  <th className="px-4 py-3 text-center w-16">Products</th>
                  <th className="px-4 py-3 min-w-[120px]">QC Status</th>
                  <th className="px-4 py-3 text-center min-w-[120px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-4 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <FileText size={32} className="text-gray-300" />
                        <p className="text-sm">No products found</p>
                        <button
                          onClick={handleAddProduct}
                          className="mt-2 text-sm text-orange-600 font-semibold hover:underline"
                        >
                          + Add Product
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product, index) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-3 text-gray-500 text-center">{index + 1}</td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-900">{product.category}</p>
                          <p className="text-xs text-gray-400">{product.name}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-mono text-gray-600">{product.fileId}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-gray-600">{product.createdDate}</p>
                        <p className="text-[10px] text-gray-400">{product.createdTime}</p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 rounded-full text-xs font-semibold text-gray-600">
                          {product.products || 1}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(product.qcStatus)}`}>
                          {getStatusIcon(product.qcStatus)}
                          {product.qcStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 text-gray-400 hover:text-orange-600 rounded-lg hover:bg-orange-50 transition" title="View">
                            <Eye size={15} />
                          </button>
                          <button className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition" title="Edit">
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                            title="Delete"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search By File Id or Category"
              className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white w-64"
            />
          </div>
          <button
            onClick={handleAddProduct}
            className="px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:bg-orange-700 transition flex items-center gap-1"
          >
            <Plus size={16} /> Add Product
          </button>
        </div>

      </div>
    </div>
  );
};

// ============================================
// 📊 FILTER BUTTON COMPONENT
// ============================================

const FilterButton = ({ label, count, active, onClick, color }) => {
  const colors = {
    yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    gray: 'bg-gray-50 text-gray-600 border-gray-200',
  };

  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-xs font-medium rounded-full border transition ${active
          ? 'bg-orange-600 text-white border-orange-600'
          : `text-gray-500 hover:bg-gray-100 border-gray-200 ${colors[color] || ''}`
        }`}
    >
      {label} {count > 0 && <span className="ml-1">({count})</span>}
    </button>
  );
};

export default SellerCatalogUpload;