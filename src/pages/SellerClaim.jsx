// src/pages/SellerClaim.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import AddCircleIcon from '@mui/icons-material/AddCircle';

const SellerClaim = () => {
    const navigate = useNavigate();
    const { seller, logout } = useSeller();

    // ✅ Get display name safely
    const getSellerName = () => {
        if (!seller) return 'Seller';
        return seller.fullName?.split(' ')[0] || seller.businessName || 'Seller';
    };

    const handleLogout = () => {
        logout();
        navigate('/seller/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-white shadow-sm border-r border-gray-200 z-10 flex flex-col justify-between">
                <div>
                    <div className="p-6 border-b border-gray-200">
                        <h1 className="text-2xl font-bold text-orange-600 tracking-tight">Velora Hub</h1>
                        <p className="text-xs text-gray-500 mt-0.5">Seller Central</p>
                        {seller && (
                            <div className="mt-3 px-2.5 py-1.5 bg-gray-100 rounded-lg inline-block">
                                <p className="text-xs text-gray-700 font-medium">
                                    Welcome, {getSellerName()}!
                                </p>
                            </div>
                        )}
                    </div>

                    <nav className="p-4 space-y-1">
                        <button
                            onClick={() => navigate('/seller/home')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                        >
                            Home
                        </button>

                        <button
                            onClick={() => navigate('/seller/dashboard')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                        >
                            Overview
                        </button>

                        <button
                            onClick={() => navigate('/seller/products')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                        >
                            Products
                        </button>

                        <button
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium bg-gray-100 text-gray-800 transition"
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
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                        >
                            Add Product
                        </button>

                        <button
                            onClick={() => navigate('/seller/catalog')}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                        >
                            Catalog Upload
                        </button>
                    </nav>
                </div>

                <div className="p-4 border-t border-gray-200">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* ✅ Main Content (તમે આપેલી ઈમેજ મુજબનું સેટિંગ) */}
            <main className="flex-1 ml-64 p-7">
                {/* Top Section: Title & Search Bar */}
                {/* Top Section: Title & Exact Search Bar Layout from image_244816.png */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    {/* Page Title */}
                    <h1 className="text-xl font-bold text-gray-800 tracking-wide">
                        Claims
                    </h1>

                    {/* Custom Search Input Wrapper */}
                    <div className="w-full sm:w-[420px]">
                        <div className="relative flex items-center border border-gray-300 rounded-md bg-white px-3 py-1.5 shadow-sm focus-within:ring-1 focus-within:ring-indigo-500 focus-within:border-indigo-500">
                            {/* Search Icon */}
                            <div className="text-gray-400 mr-2 flex items-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Actual Input Field */}
                            <input
                                type="text"
                                placeholder="Search by Sub Order ID or Ticket ID"
                                className="w-full bg-transparent border-none p-0 text-[13px] text-gray-700 placeholder-gray-400 focus:ring-0 focus:outline-none"
                            />

                            {/* Minimal Navigation Arrows inside Search Box */}
                            <div className="flex items-center gap-1 pl-2 border-l border-gray-200 text-gray-400 ml-1">
                                <button type="button" className="hover:text-gray-600 transition">
                                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                                    </svg>
                                </button>
                                <button type="button" className="hover:text-gray-600 transition">
                                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Help Caption below Search Input */}
                        <p className="text-[11px] text-gray-400 mt-1.5 text-left sm:text-right font-normal tracking-wide">
                            Press Enter to see search results or to add another ID
                        </p>
                    </div>
                </div>      

                {/* Overview Filter & Top Raise Claim Button */}
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-gray-800">Overview</span>
                        <select className="text-sm font-medium text-indigo-600 bg-transparent border-none focus:ring-0 cursor-pointer">
                            <option>Last 30 Days</option>
                            <option>Last 6 Months</option>
                            <option>All Time</option>
                        </select>
                    </div>

                    <button className="bg-indigo-700 hover:bg-indigo-800 text-white font-medium text-sm px-5 py-2.5 rounded-lg flex items-center gap-2 transition shadow-sm">
                        <span className="text-base font-bold"><AddCircleIcon /></span> Raise Claim
                    </button>
                </div>

                {/* Banner Section Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-8 flex flex-col lg:flex-row justify-between items-start gap-8">

                    {/* Left: Perfectly Styled Text Content according to image_23f4a5.png */}
                    <div className="flex-1 space-y-4">
                        {/* Main Heading - Exact Weight and Color */}
                        <h2 className="text-[26px] font-bold text-gray-800 tracking-tight leading-snug">
                            Raising claims is super-easy on Velora Hub
                        </h2>

                        {/* Features List */}
                        <ul className="space-y-3 pt-1">
                            <li className="flex items-center gap-3">
                                {/* Green Check Icon */}
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span className="text-gray-600 text-[15px] font-medium">
                                    Cut down on losses due to wrong returns
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span className="text-gray-600 text-[15px] font-medium">
                                    Transparent resolution process
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </span>
                                <span className="text-gray-600 text-[15px] font-medium">
                                    Upto 100% Claim Approval Rate*
                                </span>
                            </li>
                        </ul>

                        {/* Raise Claim Button & Disclaimer */}
                        <div className="pt-4">
                            <button className="bg-[#3b2bb3] hover:bg-[#2e2194] text-white font-medium text-sm px-5 py-2 rounded-lg flex items-center gap-2 transition-colors">
                                <span className="text-base font-bold"><AddCircleIcon /></span> Raise Claim
                            </button>
                            <p className="text-[11px] text-gray-500 mt-2 font-normal">
                                *Applicable only on genuine claims
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Video Thumbnail (જે પહેલા કોડમાં હતો તે જ અહીં રહેશે) */}
                    <div className="w-full lg:w-[400px] aspect-video bg-purple-900 rounded-xl">
                        {/* Video code */}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SellerClaim;