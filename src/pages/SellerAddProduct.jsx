// src/pages/SellerAddProduct.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { getAllSellers, updateSeller as updateSellerInDB } from '../services/indexedDB';

const INITIAL_FORM = {
  name: '', category: 'Men', subCategory: 'T-Shirts', brand: '',
  mrp: '', offerPrice: '', stock: '', sizes: '', description: ''
};

const SellerAddProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // For edit mode
  const { seller, logout, updateSeller } = useSeller();
  
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isEditMode, setIsEditMode] = useState(false);

  // Load product data if in edit mode
  useEffect(() => {
    if (id) {
      setIsEditMode(true);
      loadProductForEdit(id);
    } else {
      setLoading(false);
    }
  }, [id, seller]);

  const loadProductForEdit = async (productId) => {
    try {
      if (seller?.id) {
        const allSellers = await getAllSellers();
        const current = allSellers.find(s => s.id === seller.id);
        if (current) {
          const product = current.products.find(p => p.id === parseInt(productId));
          if (product) {
            setFormData({
              name: product.name || '',
              category: product.category || 'Men',
              subCategory: product.subCategory || 'T-Shirts',
              brand: product.brand || '',
              mrp: product.mrp || '',
              offerPrice: product.offerPrice || '',
              stock: product.stock || '',
              sizes: product.sizes || '',
              description: product.description || ''
            });
          }
        }
      }
    } catch (error) {
      console.error('Error loading product for edit:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save Product (Add or Update)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.offerPrice) {
      alert("Fill Name and Offer Price!");
      return;
    }

    const productPayload = {
      ...formData,
      stock: parseInt(formData.stock) || 0,
      offerPrice: parseFloat(formData.offerPrice),
      mrp: parseFloat(formData.mrp) || 0,
    };

    try {
      if (seller?.id) {
        const allSellers = await getAllSellers();
        const current = allSellers.find(s => s.id === seller.id);
        if (current) {
          let updatedProducts;
          
          if (isEditMode) {
            // Edit Mode
            updatedProducts = current.products.map(p => 
              p.id === parseInt(id) ? { ...p, ...productPayload } : p
            );
            alert('Product updated successfully!');
          } else {
            // Add Mode
            const newProduct = {
              ...productPayload,
              id: Date.now(),
              status: 'Active',
              createdAt: new Date().toISOString()
            };
            updatedProducts = [newProduct, ...(current.products || [])];
            alert('Product added successfully!');
          }

          const updatedSeller = { 
            ...current, 
            products: updatedProducts, 
            updatedAt: new Date().toISOString() 
          };
          
          await updateSellerInDB(seller.id, updatedSeller);
          if (updateSeller) updateSeller(updatedSeller);
          
          navigate('/seller/products');
        }
      }
    } catch (error) {
      alert('Error saving product. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-sm border-r border-gray-100 z-10 flex flex-col justify-between">
        <div>
          <div className="p-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Velora Hub</h1>
            <p className="text-xs text-gray-400 mt-0.5">Product Manager</p>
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
    onClick={() => navigate('/seller/dashboard')} 
    className="w-full text-left px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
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
    className="w-full text-left px-4 py-3 rounded-xl font-medium bg-gray-100 text-gray-900 transition"
  >
    {isEditMode ? 'Edit Product' : 'Add Product'}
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
            onClick={() => { logout(); navigate('/seller/login'); }}
            className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content - Form */}
      <div className="ml-64 flex-1 p-8 min-w-0 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              {isEditMode ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {isEditMode ? 'Update product details' : 'Fill info to add a new product'}
            </p>
          </div>
          <button 
            onClick={() => navigate('/seller/products')} 
            className="text-sm text-gray-500 hover:text-gray-800 transition"
          >
            ← Back to Products
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-4xl">
          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Product Name *</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Category *</label>
                <select 
                  value={formData.category} 
                  onChange={e => setFormData({...formData, category: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50"
                >
                  {['Men', 'Women', 'Kids', 'Electronics', 'Beauty', 'Home & Kitchen'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Offer Price *</label>
                <input 
                  type="number" 
                  value={formData.offerPrice} 
                  onChange={e => setFormData({...formData, offerPrice: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Stock Quantity</label>
                <input 
                  type="number" 
                  value={formData.stock} 
                  onChange={e => setFormData({...formData, stock: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Brand Name</label>
                <input 
                  type="text" 
                  value={formData.brand} 
                  onChange={e => setFormData({...formData, brand: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Price (MRP)</label>
                <input 
                  type="number" 
                  value={formData.mrp} 
                  onChange={e => setFormData({...formData, mrp: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea 
                  rows="3" 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
                  placeholder="Product description..."
                />
              </div>
            </div>
            
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button 
                type="submit" 
                className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition"
              >
                {isEditMode ? 'Update Product' : 'Save Product'}
              </button>
              <button 
                type="button" 
                onClick={() => navigate('/seller/products')} 
                className="px-5 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SellerAddProduct;