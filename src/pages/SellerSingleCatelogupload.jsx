// 📁 File: src/pages/SellerSingleCatalogUpload.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronLeft, Search, Plus, ChevronRight, 
  Upload, FileText, CheckCircle, XCircle, 
  Clock, Eye, Edit2, Trash2, Filter,
  Download, Shield, AlertCircle
} from 'lucide-react';

// ============================================
// 📦 DATA
// ============================================

const CATEGORIES = {
  "Men Fashion": ["Shirts", "T-Shirts", "Jeans", "Jackets", "Shoes", "Accessories"],
  "Women Fashion": ["Sarees", "Kurtis", "Dresses", "Footwear", "Bags", "Jewellery"],
  "Home & Living": ["Furniture", "Decor", "Kitchen", "Bedding", "Lighting"],
  "Kids & Toys": ["Toys", "Clothing", "Books", "School Supplies"],
  "Personal Care": ["Skincare", "Haircare", "Makeup", "Wellness"],
  "Mobiles & Tablets": ["Smartphones", "Tablets", "Accessories", "Chargers"],
  "Consumer Electronics": ["Computers", "Electronics", "Mobile Accessories", "Gaming", "Cameras", "Speakers", "Headphones", "TV Accessories", "Cables"],
};

const SUBCATEGORIES = {
  "Headphones": ["Bluetooth Headphones", "Wired Headphones", "Neckband", "Earbuds"],
  "Electronics": ["Audio & Video", "Computers", "Mobile Accessories"],
  "Speakers": ["Bluetooth Speakers", "Home Theater", "Soundbars"],
};

// ============================================
// 🧱 MAIN COMPONENT
// ============================================

function SellerSingleCatalogUpload() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [state, setState] = useState({
    activeTab: 'single', // 'single' | 'bulk'
    activeCategory: 'Your Categories',
    activeSubCategory: null,
    activeProduct: null,
    searchTerm: '',
    filterStatus: 'all', // 'all' | 'draft' | 'qc-error' | 'qc-pass' | 'qc-progress'
    breadcrumb: ['Your Categories'],
  });

  // 📦 Products State
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);

  // Load products from location state
  useEffect(() => {
    if (location.state?.newProduct) {
      setProducts(prev => [location.state.newProduct, ...prev]);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Initialize with mock products
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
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
        attributes: {
          gst: '18%',
          hsn: '85183000',
          netWeight: '250g',
          styleCode: 'SONY-001',
          size: 'One Size',
        }
      },
      {
        id: 2,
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
        attributes: {
          gst: '18%',
          hsn: '85183000',
          netWeight: '240g',
          styleCode: 'BOSE-002',
          size: 'One Size',
        }
      },
      {
        id: 3,
        category: 'Bluetooth Headphones & Earphones',
        fileId: '1782111678801-4425096-10310-IN',
        createdDate: '22 June 26',
        createdTime: '10:15 AM',
        products: 1,
        qcStatus: 'QC Pass',
        name: 'Apple AirPods Pro',
        brand: 'Apple',
        price: 24900,
        stock: 15,
        images: [],
        attributes: {
          gst: '18%',
          hsn: '85183000',
          netWeight: '200g',
          styleCode: 'APPLE-003',
          size: 'One Size',
        }
      },
      {
        id: 4,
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
        attributes: {
          gst: '18%',
          hsn: '85182200',
          netWeight: '550g',
          styleCode: 'JBL-004',
          size: 'One Size',
        }
      },
      {
        id: 5,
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
        attributes: {
          gst: '5%',
          hsn: '62041919',
          netWeight: '800g',
          styleCode: 'MEENA-005',
          size: 'Free Size',
        }
      },
      {
        id: 6,
        category: 'Sarees',
        fileId: '1782111678804-4425096-10310-IN',
        createdDate: '19 June 26',
        createdTime: '2:00 PM',
        products: 1,
        qcStatus: 'Draft',
        name: 'Kanjivaram Saree',
        brand: 'Nalli',
        price: 8999,
        stock: 12,
        images: [],
        attributes: {
          gst: '5%',
          hsn: '62041919',
          netWeight: '750g',
          styleCode: 'NALLI-006',
          size: 'Free Size',
        }
      },
    ];
    setProducts(mockProducts);
  }, []);

  // ============================================
  // 🎯 HANDLERS
  // ============================================

  const handleCategorySelect = (category) => {
    setState(prev => ({
      ...prev,
      activeCategory: category,
      activeSubCategory: null,
      breadcrumb: [category]
    }));
  };

  const handleSubCategorySelect = (subCategory) => {
    setState(prev => ({
      ...prev,
      activeSubCategory: subCategory,
      breadcrumb: [...prev.breadcrumb, subCategory]
    }));
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setShowProductForm(true);
  };

  const handleAddProduct = () => {
    navigate('/seller/add-product-with-image', {
      state: {
        category: state.activeCategory,
        subCategory: state.activeSubCategory
      }
    });
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Draft': 'bg-gray-100 text-gray-600',
      'QC Error': 'bg-red-100 text-red-600',
      'QC Pass': 'bg-green-100 text-green-600',
      'QC in Progress': 'bg-blue-100 text-blue-600',
      'Action Required': 'bg-yellow-100 text-yellow-600',
    };
    return colors[status] || 'bg-gray-100 text-gray-600';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'Draft': <FileText size={14} className="text-gray-500" />,
      'QC Error': <XCircle size={14} className="text-red-500" />,
      'QC Pass': <CheckCircle size={14} className="text-green-500" />,
      'QC in Progress': <Clock size={14} className="text-blue-500" />,
      'Action Required': <AlertCircle size={14} className="text-yellow-500" />,
    };
    return icons[status] || null;
  };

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

  const filteredProducts = products.filter(p => {
    if (state.filterStatus === 'all') return true;
    const statusMap = {
      'draft': 'Draft',
      'qc-error': 'QC Error',
      'qc-pass': 'QC Pass',
      'qc-progress': 'QC in Progress',
      'action-required': 'Action Required',
    };
    return p.qcStatus === statusMap[state.filterStatus];
  });

  // ============================================
  // 🖼️ RENDER
  // ============================================

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="w-full max-w-7xl mx-auto bg-white flex-1 flex flex-col shadow-sm">
        
        {/* ===== HEADER ===== */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1 rounded-lg hover:bg-orange-50 transition">
              <ChevronLeft size={20} className="text-gray-500 hover:text-orange-600" />
            </button>
            <div>
              <h1 className="text-base font-bold text-gray-900">Add Single Catalog</h1>
              <p className="text-[10px] text-orange-600 font-semibold uppercase tracking-wider">
                VeloraHub • SHOP MORE. LIVE BETTER.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-xs text-gray-500 hover:text-orange-600 transition flex items-center gap-1">
              <Shield size={14} /> Need Help?
            </button>
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shadow-sm">VH</div>
          </div>
        </div>

        {/* ===== TABS ===== */}
        <div className="px-4 border-b border-gray-100 bg-white">
          <div className="flex gap-6">
            <button
              onClick={() => setState(prev => ({ ...prev, activeTab: 'bulk' }))}
              className={`py-3 text-sm font-medium border-b-2 transition ${
                state.activeTab === 'bulk'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Bulk Uploads ({stats.bulk})
            </button>
            <button
              onClick={() => setState(prev => ({ ...prev, activeTab: 'single' }))}
              className={`py-3 text-sm font-medium border-b-2 transition ${
                state.activeTab === 'single'
                  ? 'border-orange-600 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Single Uploads ({stats.single})
            </button>
          </div>
        </div>

        {/* ===== STATS CARDS ===== */}
        <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 bg-gray-50/50 border-b border-gray-100">
          <StatsCard label="Total Uploads" value={stats.total} icon={Upload} color="orange" />
          <StatsCard label="Bulk Uploads" value={stats.bulk} icon={Download} color="blue" />
          <StatsCard label="Single Uploads" value={stats.single} icon={FileText} color="green" />
        </div>

        {/* ===== FILTER TABS ===== */}
        <div className="px-4 py-2 border-b border-gray-100 bg-white flex flex-wrap gap-2">
          <FilterTab label="All" count={stats.total} active={state.filterStatus === 'all'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'all' }))} />
          <FilterTab label="Action Required" count={stats.actionRequired} active={state.filterStatus === 'action-required'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'action-required' }))} color="yellow" />
          <FilterTab label="QC in Progress" count={stats.qcProgress} active={state.filterStatus === 'qc-progress'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'qc-progress' }))} color="blue" />
          <FilterTab label="QC Error" count={stats.qcError} active={state.filterStatus === 'qc-error'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'qc-error' }))} color="red" />
          <FilterTab label="QC Pass" count={stats.qcPass} active={state.filterStatus === 'qc-pass'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'qc-pass' }))} color="green" />
          <FilterTab label="Draft" count={stats.draft} active={state.filterStatus === 'draft'} onClick={() => setState(prev => ({ ...prev, filterStatus: 'draft' }))} color="gray" />
        </div>

        {/* ===== PRODUCTS TABLE ===== */}
        <div className="flex-1 p-4 overflow-auto bg-gray-50">
          {/* Info Banner */}
          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100 flex items-start gap-2">
            <AlertCircle size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-blue-700">
              QC (Quality-Check) error products can now be fixed as they appear. 
              Try to fix QC errors faster to speed up your catalog creation process.
            </p>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <th className="px-4 py-3 w-12">S.no</th>
                    <th className="px-4 py-3 min-w-[200px]">Category</th>
                    <th className="px-4 py-3 min-w-[180px]">File Id</th>
                    <th className="px-4 py-3 min-w-[140px]">Created Date</th>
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
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(product.qcStatus)}`}>
                            {getStatusIcon(product.qcStatus)}
                            {product.qcStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-center gap-1">
                            <button 
                              onClick={() => handleProductSelect(product)}
                              className="p-1.5 text-gray-400 hover:text-orange-600 rounded-lg hover:bg-orange-50 transition"
                              title="View/Edit Product"
                            >
                              <Eye size={15} />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                              title="Delete Product"
                            >
                              <Trash2 size={15} />
                            </button>
                            <button className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition" title="Edit Catalog">
                              <Edit2 size={15} />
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
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search By File Id"
                className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white w-52"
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

        {/* ===== FOOTER ===== */}
        <div className="p-3 border-t border-gray-200 bg-white flex items-center justify-between">
          <p className="text-[10px] text-gray-400 font-medium">
            VeloraHub • <span className="text-orange-600">SHOP MORE. LIVE BETTER.</span>
          </p>
          <p className="text-[10px] text-gray-400">v1.0 • {new Date().getFullYear()}</p>
        </div>

      </div>
    </div>
  );
}

// ============================================
// 📊 SUB-COMPONENTS
// ============================================

const StatsCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    orange: 'bg-orange-50 text-orange-600',
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
  };
  
  return (
    <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 flex items-center gap-3">
      <div className={`p-2 rounded-lg ${colors[color] || colors.orange}`}>
        <Icon size={16} />
      </div>
      <div>
        <p className="text-lg font-bold text-gray-900">{value}</p>
        <p className="text-[10px] text-gray-400">{label}</p>
      </div>
    </div>
  );
};

const FilterTab = ({ label, count, active, onClick, color }) => {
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
      className={`px-3 py-1.5 text-xs font-medium rounded-full transition ${
        active 
          ? `bg-orange-600 text-white border-orange-600` 
          : `text-gray-500 hover:bg-gray-100 border border-gray-200 ${colors[color] || ''}`
      }`}
    >
      {label} {count > 0 && <span className="ml-1">({count})</span>}
    </button>
  );
};

export default SellerSingleCatalogUpload;