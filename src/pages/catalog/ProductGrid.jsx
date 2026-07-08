import React from 'react';
import { Plus } from 'lucide-react'

const ProductGrid = ({ products, category, onAddProduct }) => {
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px]">
        <div className="bg-white p-8 rounded-2xl border border-gray-200 text-center max-w-md mx-auto shadow-sm">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            
          </div>
          <h3 className="text-base font-bold text-gray-800 mb-1">{category}</h3>
          <p className="text-sm text-gray-400 mb-3">No products found in this category</p>
          <button className="text-xs font-semibold text-orange-600 border border-orange-200 px-4 py-2 rounded-lg hover:bg-orange-50 transition">
            + Add Product
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-bold text-gray-900">{category}</h2>
          <p className="text-xs text-gray-500 mt-0.5">{products.length} products</p>
        </div>
        <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
          {products.length} items
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}

        {/* Add New Product Card */}
        <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-orange-400 hover:bg-orange-50/30 transition-all cursor-pointer group flex items-center justify-center min-h-[80px]">
          <div className="text-center">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto group-hover:bg-orange-100 transition">
              <Plus size={20} className="text-gray-400 group-hover:text-orange-600" />
            </div>
            <p className="text-xs text-gray-400 group-hover:text-orange-600 mt-1.5 font-medium">
              Add New Product
            </p>
          </div>
        </div>
      </div>

      {/* Tip */}
      <div className="mt-6 p-4 bg-orange-50/30 rounded-xl border border-orange-100">
        <p className="text-xs text-gray-500 text-center">
           <span className="font-semibold text-gray-700">Tip:</span> Click on a category to view its products.
          Use the search bar above to find specific categories.
        </p>
      </div>
    </>
  );
};

const ProductCard = ({ product }) => (
  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-orange-300 transition-all cursor-pointer group">
    <div className="flex items-start gap-3">
      <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center border border-orange-200 flex-shrink-0 group-hover:scale-105 transition-transform">
        <span className="text-2xl">{product.icon || ''}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-gray-800 leading-tight group-hover:text-orange-600 transition">
          {product.name}
        </h4>
        {product.brand && (
          <p className="text-[11px] text-gray-400 mt-0.5 font-medium">
            {product.brand} • ₹{product.price?.toLocaleString()}
          </p>
        )}
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[10px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full border border-orange-100">
            Active
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default ProductGrid;