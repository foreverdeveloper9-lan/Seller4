// src/pages/SellerProduct.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { getAllSellers, updateSeller as updateSellerInDB } from '../services/indexedDB';

const SellerProduct = () => {
  const navigate = useNavigate();
  const { seller, logout, updateSeller } = useSeller();
  
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load products from IndexedDB
  useEffect(() => {
    const loadProducts = async () => {
      try {
        if (!seller?.id) return setProducts(getSampleProducts());
        const allSellers = await getAllSellers();
        const current = allSellers.find(s => s.id === seller.id);
        setProducts(current?.products || []);
      } catch (e) {
        setProducts(getSampleProducts());
      }
    };
    loadProducts();
  }, [seller]);

  const getSampleProducts = () => [
    { id: 1, name: 'Silk Saree - Red', category: 'Women', subCategory: 'Sarees', brand: 'Puma', offerPrice: 1299, mrp: 1999, stock: 10, status: 'Active' },
    { id: 2, name: "Men's T-Shirt - Black", category: 'Men', subCategory: 'T-Shirts', brand: 'Nike', offerPrice: 599, mrp: 999, stock: 25, status: 'Active' }
  ];

  // Delete Product
  const handleDeleteProduct = async (id) => {
    if (window.confirm("Delete this product?")) {
      try {
        if (seller?.id) {
          const allSellers = await getAllSellers();
          const current = allSellers.find(s => s.id === seller.id);
          if (current) {
            const updatedProducts = current.products.filter(p => p.id !== id);
            const updatedSeller = { ...current, products: updatedProducts, updatedAt: new Date().toISOString() };
            await updateSellerInDB(seller.id, updatedSeller);
            if (updateSeller) updateSeller(updatedSeller);
            setProducts(updatedProducts);
            alert('Product deleted successfully!');
          }
        }
      } catch (error) {
        alert('Error deleting product. Please try again.');
      }
    }
  };

  const filteredProducts = products.filter(p =>
    [p.name, p.category, p.brand].some(val => val?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
    className="w-full text-left px-4 py-3 rounded-xl font-medium bg-gray-100 text-gray-900 transition"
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
            onClick={() => { logout(); navigate('/seller/login'); }}
            className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8 min-w-0 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Products</h2>
            <p className="text-sm text-gray-500 mt-1">Total {filteredProducts.length} products</p>
          </div>
          <button 
            onClick={() => navigate('/seller/add-product')} 
            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition"
          >
            Add Product
          </button>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center gap-3 mb-5">
            <div className="relative flex-1 max-w-sm">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-sm bg-gray-50" 
              />
            </div>
            <button className="px-3 py-1.5 border border-gray-200 rounded-xl text-xs text-gray-600 hover:bg-gray-50 transition">
              Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase border-b border-gray-200">
                <tr>
                  <th className="p-3">Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Brand</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-12 text-center text-gray-400">
                      No products found.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition">
                      <td className="p-3 font-medium text-gray-900">{product.name}</td>
                      <td className="p-3 text-gray-600">{product.category}</td>
                      <td className="p-3 text-gray-600">{product.brand || '-'}</td>
                      <td className="p-3">
                        <span className="font-bold text-gray-900">₹{product.offerPrice}</span> 
                        {product.mrp > product.offerPrice && (
                          <span className="text-xs text-gray-400 line-through ml-1">₹{product.mrp}</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span className={`font-semibold ${product.stock <= 5 ? 'text-gray-700' : 'text-gray-600'}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                          {product.status}
                        </span>
                      </td>
                      <td className="p-3 flex justify-center gap-2">
                        <button 
                          onClick={() => navigate(`/seller/edit-product/${product.id}`)} 
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition text-xs font-medium"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)} 
                          className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition text-xs font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerProduct;