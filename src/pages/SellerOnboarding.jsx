// src/pages/SellerOnboarding.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { 
  Store, 
  Phone, 
  CheckCircle, 
  TrendingUp, 
  MapPin, 
  Layers,
  FileText,
  CreditCard,
  ArrowRight,
  LogIn
} from 'lucide-react';

const SellerOnboarding = () => {
  const navigate = useNavigate();
  const { login } = useSeller();
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (!mobile || mobile.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setOtpSent(true);
      setLoading(false);
      alert('OTP sent! Demo OTP: 123456');
    }, 1000);
  };

  const handleVerifyOtp = () => {
    if (otp === '123456') {
      // Create temporary seller session with mobile only
      const sellerData = {
        id: Date.now(),
        mobile: mobile,
        fullName: '',
        businessName: '',
        email: '',
        password: mobile.slice(-4),
        registeredAt: new Date().toISOString(),
        isComplete: false
      };
      const token = btoa(`${mobile}-${Date.now()}`);
      login(sellerData, token);
      navigate('/seller/home');
    } else {
      alert('Invalid OTP. Please enter 123456');
    }
  };

  const stats = [
    { value: '11 Lakh+', label: 'Suppliers are selling commission-free', icon: TrendingUp },
    { value: '19000+', label: 'Pincodes supported for delivery', icon: MapPin },
    { value: '700+', label: 'Categories to sell', icon: Layers },
  ];

  const requirements = [
    { icon: FileText, text: 'Tax Details' },
    { icon: FileText, text: 'Enrolment ID/UIN', sub: 'For Non-GST sellers' },
    { icon: FileText, text: 'GSTIN', sub: 'Regular & Composition GST sellers' },
    { icon: CreditCard, text: 'Bank Account' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Store size={36} className="text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Welcome to Velora Hub</h1>
          <p className="text-gray-500 mt-2">Create your account to start selling</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* LEFT SIDE - Registration Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter Mobile Number
              </label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="98765 43210"
                    disabled={otpSent}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 disabled:bg-gray-50"
                  />
                </div>
                {!otpSent && (
                  <button
                    onClick={handleSendOtp}
                    disabled={loading}
                    className="px-6 py-3 bg-orange-600 text-white rounded-xl font-medium hover:bg-orange-700 transition disabled:bg-orange-300"
                  >
                    {loading ? 'Sending...' : 'Send OTP'}
                  </button>
                )}
              </div>
            </div>

            {otpSent && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    maxLength="6"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 text-center text-lg tracking-wider"
                  />
                  <button
                    onClick={handleVerifyOtp}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition"
                  >
                    Verify & Continue
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  Demo OTP: 123456
                </p>
              </div>
            )}

            {/* Terms & Conditions */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 text-center">
                By clicking continue, you agree to our{' '}
                <a href="#" className="text-orange-600">Terms & Conditions</a> and{' '}
                <a href="#" className="text-orange-600">Privacy Policy</a>
              </p>
            </div>

            {/* ✅ NEW - Login Button with Divider */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="relative flex items-center justify-center mb-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <span className="relative px-4 bg-white text-xs text-gray-400">OR</span>
              </div>
              <Link
                to="/seller/login"
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-orange-600 text-orange-600 rounded-xl font-medium hover:bg-orange-50 transition"
              >
                <LogIn size={18} /> Login to Existing Account
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - Benefits & Requirements */}
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-4">Grow your business faster by selling on Velora Hub</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-orange-100 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">All you need to sell on Velora Hub is:</h3>
              <div className="space-y-3">
                {requirements.map((req, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{req.text}</p>
                      {req.sub && (
                        <p className="text-xs text-gray-400">{req.sub}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOnboarding;