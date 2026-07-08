import React from 'react';
import { ChevronRight } from 'lucide-react';

const Breadcrumb = ({ path, onBreadcrumbClick }) => {
  if (!path || path.length === 0) return null;

  return (
    <div className="px-4 py-2 bg-gray-50 border-b border-gray-200 flex items-center gap-1 overflow-x-auto">
      {path.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight size={14} className="text-gray-400 flex-shrink-0" />}
          <button
            onClick={() => onBreadcrumbClick(index)}
            className={`text-xs whitespace-nowrap px-2 py-1 rounded transition ${
              index === path.length - 1
                ? 'font-bold text-gray-900 bg-orange-50'
                : 'text-gray-500 hover:text-orange-600 hover:bg-orange-50'
            }`}
          >
            {item}
          </button>
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;