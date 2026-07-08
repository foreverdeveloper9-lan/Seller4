// src/components/SellerHeader.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { Store, User, LogOut, LayoutDashboard, ChevronDown, CircleUser } from 'lucide-react';

const SellerHeader = () => {
  const { seller, isAuthenticated, logout } = useSeller();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/seller/login');
    setShowDropdown(false);
  };

  // ✅ SAHI NAMA DIKHEGA - Priority: fullName > businessName > mobile
  const getDisplayName = () => {
    if (seller?.fullName && seller.fullName !== 'Seller') {
      return seller.fullName.split(' ')[0];
    }
    if (seller?.businessName) {
      return seller.businessName;
    }
    if (seller?.mobile) {
      return `+91 ${seller.mobile.slice(-10)}`;
    }
    return 'Seller';
  };

  // ✅ FULL NAME FOR DROPDOWN
  const getFullName = () => {
    if (seller?.fullName && seller.fullName !== 'Seller') {
      return seller.fullName;
    }
    if (seller?.businessName) {
      return seller.businessName;
    }
    return 'Seller Account';
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/seller/home" className="text-2xl font-bold text-orange-600">
          Velora Hub
        </Link>

        <div className="relative">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-xl transition"
              >
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <User size={16} className="text-orange-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {getDisplayName()}
                </span>
                <ChevronDown size={16} className="text-gray-400" />
              </button>

              {showDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">
                      <p className="text-sm font-semibold text-gray-900">{getFullName()}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{seller?.mobile || seller?.email || 'No contact'}</p>
                      <p className="text-xs text-green-600 mt-1">✓ Verified Seller</p>
                    </div>
                    <Link to="/seller/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition">
                      <CircleUser size={16} /> My Profile
                    </Link>
                    <Link to="/seller/dashboard" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition">
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <div className="border-t border-gray-100">
                      <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition">
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/seller/login"
                className="text-gray-600 hover:text-orange-600 transition text-sm font-medium"
              >
                Login
              </Link>
              <Link
                to="/seller/onboarding"
                className="flex items-center gap-2 bg-orange-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-orange-700 transition"
              >
                <Store size={16} /> Become a Seller
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default SellerHeader;