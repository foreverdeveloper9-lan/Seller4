import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import CategorySidebar from './CategorySidebar';
import Breadcrumb from './Breadcrumb';
import ProductGrid from './ProductGrid';
import { getCategoryData, getBreadcrumbPath } from './categories';

const CatalogUpload = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Your Categories');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryPath, setCategoryPath] = useState([]);
  const [products, setProducts] = useState([]);

  // Load category data when active category changes
  useEffect(() => {
    const data = getCategoryData(activeCategory);
    setProducts(data.products || []);
    setCategoryPath(data.path || [activeCategory]);
  }, [activeCategory]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
  };
  const handleBreadcrumbClick = (index) => {
    const newPath = categoryPath.slice(0, index + 1);
    setCategoryPath(newPath);
    setActiveCategory(newPath[newPath.length - 1]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="w-full max-w-7xl mx-auto bg-white flex-1 flex flex-col shadow-sm">
        
        {/* Header */}
        <Header />

        {/* Search Bar */}
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Breadcrumb */}
        <Breadcrumb 
          path={categoryPath} 
          onBreadcrumbClick={handleBreadcrumbClick} 
        />

        {/* Main 2-Column Layout */}
        <div className="flex flex-1 bg-gray-50">
          
          {/* Sidebar */}
          <CategorySidebar 
            activeCategory={activeCategory}
            onCategorySelect={handleCategorySelect}
            searchTerm={searchTerm}
          />

          {/* Content Area */}
          <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
            <ProductGrid 
              products={products} 
              category={activeCategory}
              onAddProduct={() => {}} 
            />
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

// ============= SUB-COMPONENTS =============

const Header = () => (
  <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
    <div className="flex items-center gap-3">
      <button className="text-gray-500 hover:text-orange-600 p-1 rounded-lg hover:bg-orange-50">
        <ChevronLeft size={20} />
      </button>
      <div>
        <h1 className="text-base font-bold text-gray-900">Add Single Catalog</h1>
        <p className="text-[10px] text-orange-600 font-semibold tracking-wider uppercase">
          VeloraHub • SHOP MORE. LIVE BETTER.
        </p>
      </div>
    </div>
    <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center shadow-sm">
      <span className="text-white text-[10px] font-bold">VH</span>
    </div>
  </div>
);

const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <div className="p-4 bg-white border-b border-gray-100">
    <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider flex items-center gap-2">
      <span></span> Search Category
    </label>
    <div className="relative max-w-md">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Try Sarees, Toys, Charger, Mugs and more..."
        className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 bg-gray-50"
      />
    </div>
  </div>
);

const Footer = () => (
  <div className="p-3 border-t border-gray-200 bg-white flex items-center justify-between">
    <p className="text-[10px] text-gray-400 font-medium">
      VeloraHub • <span className="text-orange-600">SHOP MORE. LIVE BETTER.</span>
    </p>
    <p className="text-[10px] text-gray-400">v1.0 • {new Date().getFullYear()}</p>
  </div>
);

export default CatalogUpload;