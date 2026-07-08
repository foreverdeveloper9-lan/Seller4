// src/pages/SellerPromotion.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';

const SellerPromotion = () => {
    const navigate = useNavigate();
    const { seller, logout } = useSeller();

    const [activeTab, setActiveTab] = useState('deals');
    const [subTab, setSubTab] = useState('upcoming');

    const getSellerName = () => {
        if (!seller) return 'Seller';
        return seller.fullName?.split(' ')[0] || seller.businessName || 'Seller';
    };

    const handleLogout = () => {
        logout();
        navigate('/seller/login');
    };

    return (
        <div className="min-h-screen bg-[#f7f9fc] flex font-sans antialiased text-gray-700 overflow-x-hidden">

            {/* 1. 🛑 FIXED SIDEBAR MENU */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-10 flex flex-col justify-between shadow-sm">
                <div>
                    <div className="p-5 border-b border-gray-100">
                        <h1 className="text-xl font-bold text-orange-600 tracking-tight">Velora Hub</h1>
                        <p className="text-[11px] text-gray-400">Seller Central</p>
                        {seller && (
                            <div className="mt-2.5 px-3 py-1 bg-gray-50 rounded-md inline-block">
                                <p className="text-[11px] text-gray-600 font-medium">Welcome, {getSellerName()}!</p>
                            </div>
                        )}
                    </div>
                    <nav className="p-3 space-y-0.5">
                        <button onClick={() => navigate('/seller/home')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Home</button>
                        <button onClick={() => navigate('/seller/dashboard')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Overview</button>
                        <button onClick={() => navigate('/seller/products')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Products</button>
                        <button onClick={() => navigate('/seller/claim')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Claim</button>
                        <button onClick={() => navigate('/seller/promotion')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-800 transition">Promotion</button>
                        <button onClick={() => navigate('/seller/add-product')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Add Product</button>
                        <button onClick={() => navigate('/seller/catalog')} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-500 hover:bg-gray-50 transition">Catalog Upload</button>
                    </nav>
                </div>
                <div className="p-3 border-t border-gray-100">
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-gray-400 hover:bg-gray-50 transition">Logout</button>
                </div>
            </aside>

            {/* 2. ⚡ MAIN CONTENT AREA */}
            <main className="flex-1 ml-64 p-5 min-h-screen w-[calc(100%-16rem)] overflow-x-hidden">

                {/* 🎯 TOP PROMOTIONS HEADER */}
                <div className="mb-4">
                    <div className="flex justify-between items-center mb-3">
                        <h1 className="text-base font-bold text-gray-800 tracking-tight">Promotions</h1>
                        <span className="text-gray-400 text-sm cursor-pointer hover:text-gray-600">❓</span>
                    </div>

                    {/* 💜 PURPLE ALERT BANNER */}
                    <div className="bg-[#f0f0ff] border border-indigo-100 rounded-lg p-3 flex justify-between items-center shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#3b2a63] text-white flex flex-col items-center justify-center rounded text-[8px] font-black p-1 text-center leading-none tracking-tighter shrink-0 shadow-md">
                                <span className="text-[7px]">MAHA INDIAN</span>
                                <span className="text-[10px] font-black text-amber-400">SAVINGS</span>
                                <span className="text-[8px]">SALE</span>
                            </div>
                            <div>
                                <p className="text-[13px] font-bold text-gray-800 flex items-center gap-2 flex-wrap">
                                    Check & Fix your discounts for May Maha Indian Savings Sale
                                    <span className="bg-orange-50 border border-orange-200 text-orange-600 font-bold px-2 py-0.5 rounded text-[10px] inline-flex items-center shadow-sm">
                                        02h : 13m : 31s left
                                    </span>
                                </p>
                                <p className="text-[11px] text-gray-500 mt-0.5">The window is now open to review and update your discounts and prices.</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/seller/promotion-detail')}
                            className="bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-[12px] px-4 py-2 rounded shadow-sm transition whitespace-nowrap shrink-0"
                        >
                            Check Discounts
                        </button>
                    </div>
                </div>

                {/* 🛠️ MAIN NAVIGATION TABS */}
                <div className="flex border-b border-gray-200 mb-4 bg-white px-3 rounded-t-lg shadow-sm">
                    <button
                        onClick={() => setActiveTab('sale_events')}
                        className={`px-5 py-3 text-[12px] font-bold transition-all border-b-2 ${activeTab === 'sale_events' ? 'text-indigo-700 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                    >
                        Sale Events
                    </button>
                    <button
                        className="px-5 py-3 text-[12px] font-medium text-gray-400 border-b-2 border-transparent flex items-center gap-1 cursor-not-allowed"
                        disabled
                    >
                        Flexi Growth Offers <span className="bg-pink-500 text-white text-[8px] font-bold px-1 rounded-sm uppercase tracking-wide">NEW</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('deals')}
                        className={`px-5 py-3 text-[12px] font-bold transition-all border-b-2 flex items-center gap-1.5 ${activeTab === 'deals' ? 'text-indigo-700 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                    >
                        Deals <span className="bg-pink-500 text-white text-[8px] font-bold px-1 rounded-sm uppercase tracking-wide">NEW</span>
                    </button>
                    <button
                        className="px-5 py-3 text-[12px] font-medium text-gray-400 border-b-2 border-transparent cursor-not-allowed"
                        disabled
                    >
                        Flash Events
                    </button>
                </div>

                {/* 🔄 TAB CONDITIONAL RENDERING */}
                {activeTab === 'sale_events' ? (

                    /* =========================================================================
                       🟢 1. SALE EVENTS TAB CONTENT (Updated with Single Participate Button)
                       ========================================================================= */
                    <div className="space-y-4">

                        {/* 🟩 GREEN INFOGRAPHIC BANNER */}
                        <div className="bg-[#117a46] text-white rounded-lg p-4 flex justify-between items-center shadow-md relative overflow-hidden select-none">
                            <div className="max-w-[40%]">
                                <h2 className="text-[17px] font-extrabold leading-tight tracking-wide">
                                    Meesho provides guarantee of discounts being locked by sellers only
                                </h2>
                            </div>

                            <div className="flex gap-10 items-center text-center">
                                <div className="flex flex-col items-center max-w-[120px]">
                                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-bold shadow-md mb-1.5">%</div>
                                    <p className="text-[11px] font-bold leading-tight text-emerald-50">Apna discount khud decide karein</p>
                                </div>
                                <div className="flex flex-col items-center max-w-[120px]">
                                    <div className="w-8 h-8 bg-purple-500 rounded flex items-center justify-center text-sm shadow-md mb-1.5">⚙️</div>
                                    <p className="text-[11px] font-bold leading-tight text-emerald-50">Sab kuch seller panel se control karein</p>
                                </div>
                                <div className="flex flex-col items-center max-w-[120px]">
                                    <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center text-sm shadow-md mb-1.5">📊</div>
                                    <p className="text-[11px] font-bold leading-tight text-emerald-50">Competitor Ke insights dekhein</p>
                                </div>
                            </div>

                            <div className="border-l border-emerald-600/50 pl-6 pr-2 flex items-center justify-center">
                                <div className="border-2 border-dashed border-yellow-400/80 rounded-full w-20 h-20 flex flex-col items-center justify-center p-1 text-center rotate-12 bg-emerald-800/40">
                                    <span className="text-[8px] uppercase tracking-widest font-bold text-yellow-300">RISK FREE</span>
                                    <span className="text-[9px] uppercase font-black text-yellow-400 leading-none my-0.5">MEESHO</span>
                                    <span className="text-[9px] uppercase font-black text-yellow-400 leading-none">GUARANTEE</span>
                                </div>
                            </div>
                        </div>

                        {/* 📋 SUB TABS */}
                        <div className="flex bg-white rounded-t border-b border-gray-200 max-w-xs shadow-sm">
                            <button
                                onClick={() => setSubTab('upcoming')}
                                className={`flex-1 py-2 text-center text-[12px] font-bold transition-all ${subTab === 'upcoming' ? 'text-indigo-700 bg-gray-50 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                Upcoming
                            </button>
                            <button
                                onClick={() => setSubTab('live')}
                                className={`flex-1 py-2 text-center text-[12px] font-bold transition-all ${subTab === 'live' ? 'text-indigo-700 bg-gray-50 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                Live
                            </button>
                            <button
                                onClick={() => setSubTab('expired')}
                                className={`flex-1 py-2 text-center text-[12px] font-bold transition-all ${subTab === 'expired' ? 'text-indigo-700 bg-gray-50 border-b-2 border-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                Expired
                            </button>
                        </div>

                        {/* 📋 TABLE */}
                        <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
                            <div className="grid grid-cols-12 bg-[#ebf0f5] text-gray-700 font-bold text-[12px] py-3 px-5 border-b border-gray-200">
                                <div className="col-span-3">Event</div>
                                <div className="col-span-3">
                                    Estimated Benefits
                                    <span className="text-[10px] text-gray-500 font-normal block mt-0.5">Based on past sale events</span>
                                </div>
                                <div className="col-span-6">Participation Status</div>
                            </div>

                            <div className="divide-y divide-gray-100">
                                <div className="grid grid-cols-12 px-5 py-5 items-center bg-white">

                                    <div className="col-span-3 flex gap-3 items-center pr-2">
                                        <div className="w-12 h-12 bg-[#3b2a63] text-white flex flex-col items-center justify-center rounded text-[7px] font-black p-1 text-center leading-none shrink-0 shadow-sm">
                                            <span className="text-[6px]">MAHA INDIAN</span>
                                            <span className="text-[9px] font-black text-purple-300 my-0.5">SAVINGS</span>
                                            <span className="text-[7px]">SALE</span>
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">MISS 4th & 5th July</h4>
                                            <p className="text-[10px] text-gray-400 mt-0.5">Maha Indian Savings Sale</p>
                                        </div>
                                    </div>

                                    <div className="col-span-3 space-y-1 pl-2">
                                        <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                            <span className="text-green-600 text-xs">📈</span> Upto <span className="font-bold">10 times</span> more orders
                                        </p>
                                        <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                            <span className="text-orange-500 text-xs">👁️</span> Upto <span className="font-bold">10 times</span> more views
                                        </p>
                                        <p className="text-[11px] font-semibold text-gray-500 flex items-center gap-1.5">
                                            <span className="text-xs">👤</span> <span className="font-bold text-gray-700">10 crores</span> customers expected
                                        </p>
                                    </div>

                                    {/* 🛑 UPDATED SECTION: Removed Edit/Approve and added Single Participate Button */}
                                    <div className="col-span-6 grid grid-cols-12 items-center pl-4">

                                        {/* Single Participate Button Added Here */}
                                        <div className="col-span-5 pl-4">
                                            <button
                                                onClick={() => navigate('/seller/promotion/detail')} // 👈 અહિયાં પાથ સેમ હોવો જોઈએ જે App.jsx માં આપ્યો છે
                                                className="bg-[#2e1065] hover:bg-[#1e0a45] text-white text-xs font-bold py-2.5 px-6 rounded-xl transition shadow-md whitespace-nowrap tracking-wide"
                                            >
                                                Participation Now
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                ) : (

                    /* =========================================================================
                       🟣 2. DEALS TAB CONTENT
                       ========================================================================= */
                    <div className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden text-gray-700">
                        <div className="grid grid-cols-12 bg-[#ebf0f5] text-gray-700 font-bold text-[12px] py-3 px-5 border-b border-gray-200">
                            <div className="col-span-3">Event</div>
                            <div className="col-span-4">
                                Estimated Benefits
                                <span className="text-[10px] text-gray-500 font-normal block mt-0.5">Based on seller's performance in past deals</span>
                            </div>
                            <div className="col-span-5">Status</div>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {/* Card 1 */}
                            <div className="grid grid-cols-12 px-5 py-5 items-center bg-white hover:bg-gray-50/50 transition">
                                <div className="col-span-3 flex gap-3 items-center pr-2">
                                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 text-white flex flex-col items-center justify-center rounded shadow-sm font-black p-1 leading-none text-center shrink-0">
                                        <span className="text-[9px] tracking-tighter">MEGA</span>
                                        <span className="text-[8px] font-bold opacity-90 mt-0.5 tracking-widest">OFFERS</span>
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">Jul 2026</h4>
                                        <p className="text-[10px] text-gray-400 mt-0.5">Mega Offers</p>
                                    </div>
                                </div>
                                <div className="col-span-4 space-y-1 pl-2">
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-green-600 text-xs">📈</span> Upto <span className="font-bold text-gray-900">3X</span> more orders
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-orange-500 text-xs">👁️</span> Upto <span className="font-bold text-gray-900">3X</span> more views
                                    </p>
                                </div>
                                <div className="col-span-5 grid grid-cols-12 items-center pl-2">
                                    <div className="col-span-7 flex gap-2 items-start text-[11px]">
                                        <span className="text-gray-400 text-sm mt-0.5">🕒</span>
                                        <div>
                                            <p className="font-bold text-gray-800">Open for participation</p>
                                            <p className="text-[10px] text-gray-400 mt-0.5">Last day : 08 Jul</p>
                                        </div>
                                    </div>
                                    <div className="col-span-5 pl-4">
                                        <button className="w-full bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-[11px] py-2 rounded transition shadow-sm text-center">
                                            Participate
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="grid grid-cols-12 px-5 py-5 items-center bg-white hover:bg-gray-50/50 transition">
                                <div className="col-span-3 flex gap-3 items-center pr-2">
                                    <div className="w-12 h-12 bg-rose-500 text-white flex flex-col items-center justify-center rounded shadow-sm p-1 leading-none text-center shrink-0">
                                        <span className="text-lg">⏰</span>
                                        <span className="text-[6px] font-black tracking-tighter mt-0.5 uppercase">Daily Deals</span>
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">Aug 2026</h4>
                                        <p className="text-[10px] text-gray-400 mt-0.5">Bonus Daily Deals</p>
                                    </div>
                                </div>
                                <div className="col-span-4 space-y-1 pl-2">
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-green-600 text-xs">📈</span> Upto <span className="font-bold text-gray-900">100</span> more orders
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-orange-500 text-xs">👁️</span> Upto <span className="font-bold text-gray-900">100</span> more views
                                    </p>
                                </div>
                                <div className="col-span-5 grid grid-cols-12 items-center pl-2">
                                    <div className="col-span-7 flex gap-2 items-start text-[11px]">
                                        <span className="text-gray-400 text-sm mt-0.5">🕒</span>
                                        <div>
                                            <p className="font-bold text-gray-800">Open for participation</p>
                                            <p className="text-[10px] text-gray-400 mt-0.5">Last day : 24 Jul</p>
                                        </div>
                                    </div>
                                    <div className="col-span-5 pl-4">
                                        <button className="w-full bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-[11px] py-2 rounded transition shadow-sm text-center">
                                            Participate
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="grid grid-cols-12 px-5 py-5 items-center bg-white hover:bg-gray-50/50 transition">
                                <div className="col-span-3 flex gap-3 items-center pr-2">
                                    <div className="w-12 h-12 bg-[#3b2a63] text-white flex flex-col items-center justify-center rounded shadow-sm p-1 leading-none shrink-0 text-center">
                                        <span className="text-[11px] font-black tracking-tight">Daily</span>
                                        <span className="text-[10px] font-light opacity-80 mt-0.5">Deals</span>
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">Jul 2026</h4>
                                        <p className="text-[10px] text-gray-400 mt-0.5">Meesho Daily Deals</p>
                                    </div>
                                </div>
                                <div className="col-span-4 space-y-1 pl-2">
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-green-600 text-xs">📈</span> Upto <span className="font-bold text-gray-900">2X</span> more orders
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-700 flex items-center gap-1.5">
                                        <span className="text-orange-500 text-xs">👁️</span> Upto <span className="font-bold text-gray-900">100</span> more views
                                    </p>
                                </div>
                                <div className="col-span-5 grid grid-cols-12 items-center pl-2">
                                    <div className="col-span-7 flex gap-2 items-start text-[11px]">
                                        <span className="text-green-600 text-xs mt-0.5">✓</span>
                                        <div>
                                            <p className="font-bold text-gray-800">Participation confirmed</p>
                                        </div>
                                    </div>
                                    <div className="col-span-5 pl-4">
                                        <button className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-bold text-[11px] py-2 rounded transition shadow-sm text-center">
                                            View Deals Schedule
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 4 */}
                            <div className="grid grid-cols-12 px-5 py-5 items-center bg-white hover:bg-gray-50/50 transition">
                                <div className="col-span-3 flex gap-3 items-center pr-2">
                                    <div className="w-12 h-12 bg-gray-400 text-white flex flex-col items-center justify-center rounded shadow-sm p-1 leading-none shrink-0 text-center">
                                        <span className="text-[11px] font-black tracking-tight">Daily</span>
                                        <span className="text-[10px] font-light opacity-80 mt-0.5">Deals</span>
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">Jun 2026</h4>
                                        <p className="text-[10px] text-gray-400 mt-0.5">Meesho Daily Deals</p>
                                    </div>
                                </div>
                                <div className="col-span-4 space-y-1 pl-2">
                                    <p className="text-[11px] font-semibold text-gray-400 flex items-center gap-1.5">
                                        <span>📈</span> Upto <span className="font-bold">2x</span> more orders
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-400 flex items-center gap-1.5">
                                        <span>👁️</span> Upto <span className="font-bold">100</span> more views
                                    </p>
                                </div>
                                <div className="col-span-5 grid grid-cols-12 items-center pl-2">
                                    <div className="col-span-7 flex gap-2 items-center text-[11px]">
                                        <span className="text-green-600 text-xs">✓</span>
                                        <p className="font-bold text-gray-500">Deal completed</p>
                                    </div>
                                    <div className="col-span-5 pl-4">
                                        <button className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-bold text-[11px] py-2 rounded transition shadow-sm text-center">
                                            View Deals Schedule
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 5 */}
                            <div className="grid grid-cols-12 px-5 py-5 items-center bg-white hover:bg-gray-50/50 transition">
                                <div className="col-span-3 flex gap-3 items-center pr-2">
                                    <div className="w-12 h-12 bg-gray-400 text-white flex flex-col items-center justify-center rounded shadow-sm p-1 leading-none shrink-0 text-center">
                                        <span className="text-[11px] font-black tracking-tight">Daily</span>
                                        <span className="text-[10px] font-light opacity-80 mt-0.5">Deals</span>
                                    </div>
                                    <div>
                                        <h4 className="font-extrabold text-gray-800 text-[12px] whitespace-nowrap">May 2026</h4>
                                        <p className="text-[10px] text-gray-400 mt-0.5">Meesho Daily Deals</p>
                                    </div>
                                </div>
                                <div className="col-span-4 space-y-1 pl-2">
                                    <p className="text-[11px] font-semibold text-gray-400 flex items-center gap-1.5">
                                        <span>📈</span> Upto <span className="font-bold">2X</span> more orders
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-400 flex items-center gap-1.5">
                                        <span>👁️</span> Upto <span className="font-bold">100</span> more views
                                    </p>
                                </div>
                                <div className="col-span-5 grid grid-cols-12 items-center pl-2">
                                    <div className="col-span-7 flex gap-2 items-center text-[11px]">
                                        <span className="text-green-600 text-xs">✓</span>
                                        <p className="font-bold text-gray-500">Deal completed</p>
                                    </div>
                                    <div className="col-span-5 pl-4">
                                        <button className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 font-bold text-[11px] py-2 rounded transition shadow-sm text-center">
                                            View Deals Schedule
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default SellerPromotion;