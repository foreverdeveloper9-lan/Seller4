// src/admin/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, Eye, EyeOff } from 'lucide-react';

const AdminLogin = () => {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Password hide/show toggle
  const [error, setError] = useState('');

  // --- DEFAULT CREDENTIALS ---
  const DEFAULT_EMAIL = 'Dhruv001@gmail.com';
  const DEFAULT_PASSWORD = 'dhruv007';

  // --- SUBMIT HANDLER ---
  const handleSubmit = (e) => {
    e.preventDefault(); // Refresh rokne ke liye
    setError('');

    // LocalStorage se updated profile credentials check karo
    const storedAdmin = localStorage.getItem('admin');
    let targetEmail = DEFAULT_EMAIL;
    let targetPassword = DEFAULT_PASSWORD;

    if (storedAdmin) {
      const parsedAdmin = JSON.parse(storedAdmin);
      targetEmail = parsedAdmin.email || DEFAULT_EMAIL;
      targetPassword = parsedAdmin.password || DEFAULT_PASSWORD;
    }

    // Credentials verification
    if (email.toLowerCase() === targetEmail.toLowerCase() && password === targetPassword) {
      localStorage.setItem('admin', JSON.stringify({ 
        email: targetEmail, 
        password: targetPassword, 
        role: 'admin' 
      }));
      navigate('/admin/dashboard'); // Success redirect
    } else {
      setError('Invalid admin credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mt-4">Dhruv's Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">Login to manage sellers</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Admin Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Dhruv001@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 text-sm text-gray-800"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 text-sm text-gray-800"
                  required
                />
                <button
                  type="button" // Form submit trigger hone se rokne ke liye
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-orange-600 text-white rounded-xl text-sm font-medium hover:bg-orange-700 transition shadow-md"
            >
              Login as Admin
            </button>
          </form>

          {/* Sandbox Keys Notice */}
          <div className="mt-6 text-center border-t border-gray-100 pt-4 text-[11px] text-gray-400">
            Demo Keys: <span className="font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">Dhruv001@gmail.com</span> / <span className="font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">dhruv007</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;