import React from 'react';
import { CATEGORIES } from './categories';

const CategorySidebar = ({ activeCategory, onCategorySelect, searchTerm }) => {
  const filteredCategories = CATEGORIES.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between">
      <div className="overflow-y-auto max-h-[calc(100vh-240px)]">
        <div className="px-4 py-2 bg-orange-50 border-b border-orange-100">
          <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">
            All Categories
          </p>
        </div>
        {filteredCategories.length === 0 ? (
          <div className="p-4 text-center text-xs text-gray-400">No categories found</div>
        ) : (
          filteredCategories.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.id}
                onClick={() => onCategorySelect(cat.name)}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition-all flex items-center justify-between relative ${
                  isActive
                    ? 'bg-orange-600 text-white font-semibold shadow-sm'
                    : 'text-gray-600 hover:bg-orange-50 border-b border-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs">{cat.icon}</span>
                  <span>{cat.name}</span>
                </div>
                {isActive && (
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-[6px] border-y-transparent border-r-[6px] border-r-gray-50"></span>
                )}
              </button>
            );
          })
        )}
      </div>

      <div className="p-4 border-t border-gray-200 bg-orange-50/50">
        <p className="text-xs text-gray-500 font-medium">Can't find the category?</p>
        <button className="text-orange-600 font-bold text-xs mt-0.5 hover:underline flex items-center gap-1">
          <span>+</span> Search Category
        </button>
      </div>
    </div>
  );
};
export default CategorySidebar;