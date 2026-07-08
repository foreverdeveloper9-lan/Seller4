// src/pages/SellerParticipationDetail.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';

const SellerParticipationDetail = () => {
    const navigate = useNavigate();
    const { seller, logout } = useSeller();

    const getSellerName = () => {
        if (!seller) return 'Seller';
        return seller.fullName?.split(' ')[0] || seller.businessName || 'Seller';
    };

    const handleLogout = () => {
        logout();
        navigate('/seller/login');
    };

    // પ્રોડક્ટ્સનો પ્રારંભિક ડેટા (ડિસ્કાઉન્ટ વેલ્યુ શરૂઆતમાં % સાથે જ સ્ટોર કરી છે)
    const initialProducts = [
        {
            id: 1,
            name: "Neckband True Wireless Bluetooth Earphones with 8 Hours Playtime ...",
            catalogId: "325156517",
            styleId: "red neckband,",
            priceBefore: 280,
            bankPrice: "₹279",
            suggestedDiscount: "10%",
            discountType: "Competitor Discount",
            appliedDiscount: "5 %", // % સાથે ડિફોલ્ટ વેલ્યુ
            bankPriceAfter: 265,
            status: "Higher than competitor price of ₹ 255",
            statusType: "error",
            hasLive: true,
            isNew: true
        },
        {
            id: 2,
            name: "BT Wireless Earbuds Bluetooth Headphones With Charging Case...",
            catalogId: "435528381",
            styleId: "buds126",
            priceBefore: 195,
            bankPrice: "₹194",
            suggestedDiscount: "10%",
            discountType: "Competitor Discount",
            appliedDiscount: "5 %",
            bankPriceAfter: 184,
            status: "Equal to competitor price of ₹ 185",
            statusType: "success",
            hasLive: true,
            isNew: false
        },
        {
            id: 3,
            name: "Airpods Wireless Bluetooth and Earbuds With Charging Case, 5.4...",
            catalogId: "293551386",
            styleId: "white buds",
            priceBefore: 193,
            bankPrice: "₹192",
            suggestedDiscount: "17%",
            discountType: "Similar Product Discount",
            appliedDiscount: "5 %",
            bankPriceAfter: 182,
            status: "Higher than similar product price of ₹ 162",
            statusType: "error",
            hasLive: false,
            isNew: false
        },
        {
            id: 4,
            name: "AIRPOD PRO - A True Wireless ...",
            catalogId: "394851234",
            styleId: "pro_white",
            priceBefore: 205,
            bankPrice: "₹204",
            suggestedDiscount: "12%",
            discountType: "Similar Product Discount",
            appliedDiscount: "5 %",
            bankPriceAfter: 193,
            status: "Higher than similar product price...",
            statusType: "error",
            hasLive: false,
            isNew: false
        }
    ];

    const [products, setProducts] = useState(initialProducts);

    // 🛠️ ઇનપુટ હેન્ડલર: જે નંબર અને % બંને એકસાથે ઇનપુટ બોક્સની અંદર જ મેનેજ કરશે
    const handleDiscountInputChange = (id, inputValue) => {
        // ફક્ત નંબર્સ જ અલગ તારવો
        const onlyNumbers = inputValue.replace(/[^0-9]/g, '');
        
        setProducts(prev => prev.map(product => {
            if (product.id === id) {
                // જો યુઝર બધું ભૂંસી નાખે (ખાલી કરે), તો ખાલી રાખવું જેથી ટાઇપ કરી શકાય
                let displayValue = '';
                let finalDiscountNum = 0;

                if (onlyNumbers !== '') {
                    displayValue = `${onlyNumbers} %`; // નંબરની પાછળ સ્પેસ અને % ઓટોમેટીક લાગી જશે
                    finalDiscountNum = Number(onlyNumbers);
                }

                // નવી ડિસ્કાઉન્ટ પ્રાઇઝની લાઇવ ગણતરી
                const newPriceAfter = Math.round(
                    product.priceBefore - (product.priceBefore * (finalDiscountNum / 100))
                );

                return {
                    ...product,
                    appliedDiscount: displayValue, // આ ઇનપુટ બોક્સમાં દેખાશે (દા.ત. "12 %")
                    calculatedPriceAfter: onlyNumbers === '' ? '' : `₹${newPriceAfter}`
                };
            }
            return product;
        }));
    };

    return (
        <div className="min-h-screen bg-[#f7f9fc] flex font-sans antialiased text-gray-700 overflow-x-hidden">
            <style>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>

            {/* 1. Sidebar */}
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

            {/* 2. Main Content Area */}
            <main className="flex-1 ml-64 p-5 min-h-screen pb-24 w-[calc(100%-16rem)] overflow-x-hidden">
                
                <div className="flex items-center gap-2.5 mb-4">
                    <button onClick={() => navigate('/seller/promotion')} className="text-gray-400 hover:text-gray-700 font-normal text-lg transition">❮</button>
                    <h1 className="text-[16px] font-bold text-gray-800 tracking-tight">Maha Indian Savings Sale</h1>
                </div>

                {/* Event Statistics Panels (From image_ff2f4b.png) */}
                <div className="grid grid-cols-12 gap-4 mb-4">
                    <div className="col-span-7 bg-white border border-gray-200 rounded-xl p-4 flex justify-between shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
                        <div className="flex gap-3">
                            <div className="w-12 h-12 bg-purple-900 rounded-lg flex items-center justify-center text-center p-1 text-white flex-shrink-0 shadow-sm">
                                <span className="text-[8px] font-bold block uppercase leading-none text-purple-200">Maha Indian</span>
                                <span className="text-[9px] font-extrabold tracking-tight leading-tight block">SALE</span>
                            </div>
                            <div>
                                <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Event Duration</h3>
                                <p className="text-[13px] font-bold text-gray-800 mt-0.5">MISS 4th & 5th July</p>
                                <p className="text-[11px] text-gray-500 mt-0.5">Maha Indian Savings Sale</p>
                            </div>
                        </div>
                        <div className="border-l border-gray-100 pl-4">
                            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Participate Before</h3>
                            <p className="text-[13px] font-bold text-gray-800 mt-0.5">02 July</p>
                            <p className="text-[10px] text-red-500 font-semibold bg-red-50 px-1.5 py-0.5 rounded mt-0.5 inline-block">11:59 PM</p>
                        </div>
                        <div className="border-l border-gray-100 pl-4">
                            <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Eligible Products</h3>
                            <p className="text-[13px] font-bold text-gray-800 mt-0.5">10</p>
                            <p className="text-[11px] text-gray-400 mt-0.5">Minimum Discount: <span className="font-semibold text-gray-600">5%</span></p>
                        </div>
                    </div>

                    <div className="col-span-5 bg-white border border-gray-200 rounded-xl p-3 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
                        <div className="flex items-center justify-between px-1">
                            <div className="w-14 h-14 rounded-full border-[7px] border-orange-500 flex items-center justify-center shadow-inner flex-shrink-0">
                                <div className="w-full h-full rounded-full bg-white"></div>
                            </div>
                            <div className="flex-1 pl-4 space-y-1">
                                <div className="flex justify-between items-center text-[10px] font-medium">
                                    <span className="flex items-center gap-1.5 text-gray-400"><span className="w-2 h-2 rounded-full bg-slate-400 inline-block"></span> Not Participated</span>
                                    <span className="font-bold text-gray-700">0</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-medium">
                                    <span className="flex items-center gap-1.5 text-orange-600 font-semibold"><span className="w-2 h-2 rounded-full bg-orange-500 inline-block"></span> Ok-Ok Discount</span>
                                    <span className="font-bold text-gray-800">10</span>
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-medium">
                                    <span className="flex items-center gap-1.5 text-gray-400"><span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span> Good Discount</span>
                                    <span className="font-bold text-gray-700">0</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-orange-50/70 border border-orange-100 rounded-md px-2 py-1 flex items-center justify-between text-[10px] mt-1.5">
                            <p className="text-amber-800 font-medium flex items-center gap-1">
                                ℹ️ Achieve Sale Potential: <span className="font-bold text-gray-900">3219 orders/day</span>
                                <span className="text-green-600 font-bold flex items-center gap-0.5 ml-0.5">▲ 10%</span>
                            </p>
                            <span className="text-indigo-600 font-bold underline cursor-pointer hover:text-indigo-800">View</span>
                        </div>
                    </div>
                </div>

                {/* Participation Confirmed Banner */}
                <div className="bg-white border border-gray-100 rounded-lg p-3.5 flex justify-between items-start gap-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)] mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xl shadow-inner">🎯</div>
                        <div><h2 className="text-[13px] font-bold text-gray-800">Participation Confirmed : 10 Products</h2></div>
                    </div>
                    <div className="text-right max-w-xl border-l pl-4 border-gray-100 hidden md:block">
                        <p className="text-[9px] text-gray-400 font-semibold mb-0.5">Conditions apply</p>
                        <p className="text-[9px] text-gray-400 leading-tight">• If you increase the price of any product, it will be removed from the sale.</p>
                    </div>
                </div>

                {/* Progress Tabs */}
                <div className="flex border-b border-gray-200 mb-4 bg-white px-2 rounded-t-lg">
                    <button className="px-5 py-3 text-[12px] font-semibold text-gray-500 flex items-center gap-2 border-b-2 border-transparent">
                        <span className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-gray-400 font-bold">1</span> Select and Add (0)
                    </button>
                    <button className="px-5 py-3 text-[12px] font-bold text-indigo-700 border-b-2 border-indigo-600 flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">2</span> Products Added to Sale (10)
                    </button>
                </div>

                {/* Filter Tags */}
                <div className="flex gap-2 mb-4 items-center overflow-x-auto pb-1 max-w-full no-scrollbar">
                    <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">Filter by :</span>
                    <div className="border border-gray-200 rounded-md px-2.5 py-1.5 bg-white text-[11px] text-gray-600 cursor-pointer flex items-center gap-2 hover:bg-gray-50 whitespace-nowrap">
                        Category <span className="text-[8px] text-gray-400">▼</span>
                    </div>
                    <div className="h-4 w-[1px] bg-gray-200 mx-1 flex-shrink-0"></div>
                    <button className="border border-amber-200 bg-amber-50/50 text-amber-800 text-[11px] px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 whitespace-nowrap shadow-sm flex-shrink-0">
                        <span>🥯</span> OK OK Discount <span className="text-gray-400 font-normal text-[10px] ml-0.5">10 products</span>
                    </button>
                </div>

                {/* Table Layout */}
                <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-x-auto">
                    <div className="min-w-[1000px]">
                        <div className="grid grid-cols-12 bg-[#eef2f6] text-gray-600 font-bold text-[11px] py-2.5 px-4 border-b border-gray-200 tracking-wider">
                            <div className="col-span-3 flex items-center gap-2.5">
                                <input type="checkbox" defaultChecked className="rounded text-indigo-600 focus:ring-0 w-3.5 h-3.5" />
                                <span>Product Details</span>
                            </div>
                            <div className="col-span-2 pl-4">Price Before Discount</div>
                            <div className="col-span-2">Suggested Discount</div>
                            <div className="col-span-2 bg-[#f4f7fa] py-2 px-2 -my-2.5 border-x border-gray-200 text-center flex flex-col justify-center">
                                <span>Sale Discount %</span>
                                <span className="text-[9px] text-gray-400 font-normal mt-0.5">Discount Applied</span>
                            </div>
                            <div className="col-span-3 pl-4">Price After Discount</div>
                        </div>

                        {products.map((item) => (
                            <div key={item.id} className="grid grid-cols-12 px-4 py-4 items-center border-b border-gray-100 last:border-b-0 text-[11px]">
                                <div className="col-span-3 flex items-start gap-2.5">
                                    <input type="checkbox" defaultChecked className="mt-1 rounded text-indigo-600 focus:ring-0 w-3.5 h-3.5" />
                                    <div className="w-10 h-10 bg-gray-50 border border-gray-200 rounded flex-shrink-0 flex items-center justify-center text-xs text-gray-300 font-bold shadow-inner">📦</div>
                                    <div className="overflow-hidden">
                                        <h4 className="text-gray-800 font-medium leading-tight mb-1 truncate text-[11px] max-w-[180px]" title={item.name}>{item.name}</h4>
                                        <p className="text-[10px] text-gray-400 leading-none mb-0.5">Catalog ID: {item.catalogId}</p>
                                        <p className="text-[10px] text-gray-400 leading-none">Style ID: {item.styleId}</p>
                                    </div>
                                </div>

                                <div className="col-span-2 pl-4">
                                    <p className="font-bold text-gray-800 text-[12px]">₹{item.priceBefore}</p>
                                    <p className="text-[10px] text-gray-400 mt-0.5">Bank Price: {item.bankPrice}</p>
                                </div>

                                <div className="col-span-2 flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] text-indigo-700 font-bold flex-shrink-0">{item.suggestedDiscount}</span>
                                    <div className="space-y-0.5">
                                        <div className="flex items-center gap-1">
                                            <span className="bg-green-500 text-white px-1 py-0.5 text-[8px] font-bold uppercase rounded-sm leading-none tracking-wide">Live</span>
                                            {item.isNew && <span className="bg-pink-500 text-white px-1 py-0.5 text-[8px] font-bold uppercase rounded-sm leading-none tracking-wide">New</span>}
                                        </div>
                                        <p className="text-[10px] text-indigo-600 font-medium hover:underline cursor-pointer flex items-center gap-0.5 border-b border-dashed border-indigo-300 w-max leading-none pb-0.5">{item.discountType} <span className="text-[8px]">↗</span></p>
                                    </div>
                                </div>

                                {/* 🛠️ UPDATED INPUT CONTAINER: આખા ઇનપુટ બોક્સની અંદર જ નંબર અને % સાથે ટાઇપ થશે */}
                                <div className="col-span-2 text-center px-4 flex flex-col items-center justify-center gap-1.5">
                                    <div className="flex items-center justify-between border border-gray-300 rounded bg-white px-2 py-1.5 w-full max-w-[90px] focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition shadow-inner">
                                        <input 
                                            type="text" 
                                            value={item.appliedDiscount}
                                            onChange={(e) => handleDiscountInputChange(item.id, e.target.value)}
                                            className="w-full bg-transparent border-0 p-0 text-gray-800 font-semibold text-[12px] focus:ring-0 text-center outline-none"
                                            maxLength="5" // "XX %" ફોર્મેટ સાચવવા માટે
                                            placeholder="5 %"
                                        />
                                        <span className="text-gray-400 text-[11px] flex-shrink-0 ml-1 select-none">✏️</span>
                                    </div>
                                    <span className="bg-amber-50 text-amber-700 text-[9px] px-2 py-0.5 rounded-full font-semibold border border-amber-100 whitespace-nowrap shadow-sm select-none">
                                        🔸 Ok-Ok Discount
                                    </span>
                                </div>

                                <div className="col-span-3 pl-4 grid grid-cols-12 gap-2 items-center">
                                    <div className="col-span-4">
                                        <p className="font-bold text-gray-800 text-[12px]">
                                            {item.calculatedPriceAfter !== undefined ? item.calculatedPriceAfter : `₹${Math.round(item.priceBefore - (item.priceBefore * (Number(item.appliedDiscount.replace(/[^0-9]/g, '')) / 100)))}`}
                                        </p>
                                        <p className="text-[9px] text-gray-400 mt-0.5 whitespace-nowrap">Bank Price: ₹{item.bankPriceAfter}</p>
                                    </div>
                                    <div className="col-span-8">
                                        <div className={`p-1.5 rounded-md text-[10px] font-medium leading-tight flex items-start gap-1 border ${item.statusType === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>
                                            <span className="text-xs leading-none">{item.statusType === 'success' ? '👍' : '🟠'}</span>
                                            <span className="text-[10px]">{item.status}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Sticky Bar */}
                <div className="fixed bottom-0 left-64 right-0 bg-white border-t border-gray-200 px-5 py-2.5 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-20">
                    <div className="text-[11px] text-gray-500 font-medium flex items-center gap-3">
                        <span>0 products updated</span>
                        <span className="text-gray-200">|</span>
                        <button className="text-red-500 font-bold flex items-center gap-1 hover:text-red-600 transition">🗑️ Remove</button>
                    </div>
                    <div className="flex gap-2">
                        <button className="border border-indigo-600 text-indigo-600 text-[11px] font-bold px-4 py-2 rounded hover:bg-indigo-50 transition tracking-wide">Update Bulk Discount</button>
                        <button className="bg-[#cbd5e1] text-white text-[11px] font-bold px-5 py-2 rounded cursor-not-allowed tracking-wide shadow-sm">Update Discount</button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SellerParticipationDetail;