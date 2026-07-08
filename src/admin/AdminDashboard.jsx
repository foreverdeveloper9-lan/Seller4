// src/admin/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSellers, deleteSeller, getDashboardStats } from '../services/indexedDB';
import { Shield, Users, Trash2, Search, LogOut, CheckCircle, XCircle, Mail, Settings, Save, Edit2, Lock } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  const [sellers, setSellers] = useState([]); // Sellers list data
  const [searchTerm, setSearchTerm] = useState(''); // Real-time search string
  const [selectedSeller, setSelectedSeller] = useState(null); // Selected seller for detail modal
  const [showModal, setShowModal] = useState(false); // Detail modal toggle
  const [stats, setStats] = useState({ totalSellers: 0, completedSellers: 0 }); // KPI counts
  
  // Profile Settings States
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [adminEmail, setAdminEmail] = useState('Dhruv001@gmail.com');
  const [adminPassword, setAdminPassword] = useState('dhruv007');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState({ error: '', success: '' }); // Merged status messages

  // --- LIFECYCLE ---
  useEffect(() => {
    loadSellers();
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      const admin = JSON.parse(storedAdmin);
      setAdminEmail(admin.email || 'Dhruv001@gmail.com');
      setAdminPassword(admin.password || 'dhruv007');
    }
  }, []);

  const loadSellers = async () => {
    setSellers(await getAllSellers());
    setStats(await getDashboardStats());
  };

  // --- HANDLERS ---
  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  const handleDeleteSeller = async (id) => {
    if (window.confirm('Are you sure you want to delete this seller?')) {
      await deleteSeller(id);
      await loadSellers();
      setShowModal(false);
    }
  };

  const handleUpdateProfile = () => {
    setProfileMsg({ error: '', success: '' });
    
    if (newPassword && newPassword !== confirmPassword) {
      return setProfileMsg({ error: 'Passwords do not match!', success: '' });
    }
    
    const updatedAdmin = {
      email: adminEmail,
      password: newPassword || adminPassword,
      role: 'admin',
      updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('admin', JSON.stringify(updatedAdmin));
    setAdminPassword(updatedAdmin.password);
    setProfileMsg({ error: '', success: 'Profile updated successfully!' });
    setNewPassword(''); setConfirmPassword(''); setIsEditing(false);
    setTimeout(() => setProfileMsg({ error: '', success: '' }), 3000);
  };

  // --- FILTER LOGIC ---
  const filteredSellers = sellers.filter(s => 
    [s.businessName, s.fullName, s.mobile, s.email, s.gstNumber]
      .some(val => val?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const statCards = [
    { title: 'Total Sellers', value: stats.totalSellers, icon: Users, color: 'text-blue-500 bg-blue-500' },
    { title: 'Completed Sellers', value: stats.completedSellers, icon: CheckCircle, color: 'text-green-500 bg-green-500' },
    { title: 'Pending Sellers', value: stats.totalSellers - stats.completedSellers, icon: XCircle, color: 'text-yellow-500 bg-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      
      {/* --- SIDEBAR MENU --- */}
      <div className="w-64 bg-gray-900 shadow-lg fixed h-full p-6 flex flex-col justify-between text-white z-10">
        <div>
          <div className="flex items-center gap-2 pb-6 border-b border-gray-800">
            <Shield size={28} className="text-orange-500" />
            <h1 className="text-xl font-bold">DHRUV'S Panel</h1>
          </div>
          <nav className="mt-6 space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-orange-600">
              <Users size={18} /> Sellers
            </button>
            <button onClick={() => setShowProfileModal(true)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 transition">
              <Settings size={18} /> Profile Settings
            </button>
          </nav>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-red-400 transition">
          <LogOut size={18} /> Chall Nikalle Beta
        </button>
      </div>

      {/* --- MAIN MAIN WINDOW --- */}
      <div className="flex-1 ml-64 p-8">
        {/* Header & Search */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Seller Management</h1>
            <p className="text-gray-500 text-sm">Manage all registered sellers</p>
          </div>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search sellers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 w-64 bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {statCards.map((c, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{c.value}</p>
                <p className="text-sm text-gray-500">{c.title}</p>
              </div>
              <div className={`p-3 rounded-xl bg-opacity-10 ${c.color.split(' ')[1]}`}>
                <c.icon size={24} className={c.color.split(' ')[0]} />
              </div>
            </div>
          ))}
        </div>

        {/* Sellers Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase">
              <tr>
                {['Seller', 'Contact', 'GST Number', 'PAN Number', 'Bank Account', 'Status', 'Actions'].map((h, idx) => (
                  <th key={idx} className="p-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredSellers.length === 0 ? (
                <tr><td colSpan="7" className="p-8 text-center text-gray-400">No sellers registered yet</td></tr>
              ) : (
                filteredSellers.map((seller, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 cursor-pointer transition" onClick={() => { setSelectedSeller(seller); setShowModal(true); }}>
                    <td className="p-4">
                      <p className="font-medium text-gray-900">{seller.businessName || seller.fullName || 'N/A'}</p>
                      <p className="text-xs text-gray-400">ID: {seller.id}</p>
                    </td>
                    <td className="p-4">
                      <p>{seller.mobile || 'N/A'}</p>
                      <p className="text-xs text-gray-400">{seller.email}</p>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${seller.gstNumber ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {seller.gstNumber || 'Not Provided'}
                      </span>
                    </td>
                    <td className="p-4 font-mono">{seller.panNumber || 'N/A'}</td>
                    <td className="p-4">
                      <p>{seller.bankName || 'N/A'}</p>
                      <p className="text-xs text-gray-400">****{seller.accountNumber?.slice(-4) || ''}</p>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${seller.isComplete ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {seller.isComplete ? 'Complete' : 'Pending'}
                      </span>
                    </td>
                    <td className="p-4">
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteSeller(seller.id); }} className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- POPUP MODAL 1: SELLER DETAILS --- */}
      {showModal && selectedSeller && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b bg-white flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Seller Details</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 text-lg">✕</button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4 text-sm">
              {[['Business Name', selectedSeller.businessName], ['Full Name', selectedSeller.fullName], ['Mobile Number', selectedSeller.mobile], ['Email', selectedSeller.email], ['GST Number', selectedSeller.gstNumber, 'text-green-600'], ['PAN Number', selectedSeller.panNumber], ['Bank Name', selectedSeller.bankName], ['Account Number', selectedSeller.accountNumber]].map(([label, val, col]) => (
                <div key={label}><p className="text-xs text-gray-400">{label}</p><p className={`font-medium ${col || 'text-gray-800'}`}>{val || 'N/A'}</p></div>
              ))}
              <div className="col-span-2"><p className="text-xs text-gray-400">Address</p><p className="font-medium text-gray-800">{`${selectedSeller.address || ''}, ${selectedSeller.city || ''}, ${selectedSeller.state || ''} - ${selectedSeller.pincode || ''}`}</p></div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end">
              <button onClick={() => handleDeleteSeller(selectedSeller.id)} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium">Delete Seller</button>
            </div>
          </div>
        </div>
      )}

      {/* --- POPUP MODAL 2: ADMIN PROFILE SETTINGS --- */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => { setShowProfileModal(false); setIsEditing(false); setProfileMsg({ error: '', success: '' }); }}>
          <div className="bg-white rounded-2xl max-w-md w-full mx-4 shadow-xl p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center pb-3 border-b">
              <h2 className="text-xl font-bold text-gray-900">Profile Settings</h2>
              <button onClick={() => { setShowProfileModal(false); setIsEditing(false); }} className="text-gray-400">✕</button>
            </div>
            
            {profileMsg.error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs border border-red-100">{profileMsg.error}</div>}
            {profileMsg.success && <div className="bg-green-50 text-green-600 p-3 rounded-xl text-xs border border-green-100">{profileMsg.success}</div>}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Admin Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} disabled={!isEditing} className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm ${!isEditing ? 'bg-gray-50 text-gray-500 border-gray-200' : 'border-gray-300 bg-white'}`} />
              </div>
            </div>

            {isEditing && [['New Password', newPassword, setNewPassword], ['Confirm Password', confirmPassword, setConfirmPassword]].map(([lbl, val, setVal]) => (
              <div key={lbl}>
                <label className="block text-xs font-medium text-gray-700 mb-1">{lbl}</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="password" value={val} onChange={(e) => setVal(e.target.value)} placeholder={`Enter ${lbl.toLowerCase()}`} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm" />
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              {isEditing ? (
                <>
                  <button onClick={() => { setIsEditing(false); setNewPassword(''); setConfirmPassword(''); setProfileMsg({ error: '', success: '' }); }} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50">Cancel</button>
                  <button onClick={handleUpdateProfile} className="flex-1 py-2.5 bg-orange-600 text-white rounded-xl text-sm font-medium hover:bg-orange-700 flex items-center justify-center gap-2"><Save size={16} /> Save</button>
                </>
              ) : (
                <button onClick={() => setIsEditing(true)} className="w-full py-2.5 bg-orange-600 text-white rounded-xl text-sm font-medium hover:bg-orange-700 flex items-center justify-center gap-2"><Edit2 size={16} /> Edit Profile</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;