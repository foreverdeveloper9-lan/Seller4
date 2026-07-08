// src/pages/SellerProfile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { 
  User, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  FileText,
  Shield,
  CheckCircle,
  Edit2,
  Save,
  X,
  ArrowLeft
} from 'lucide-react';

const SellerProfile = () => {
  const navigate = useNavigate();
  const { seller, updateSeller } = useSeller();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: seller?.fullName || '',
    businessName: seller?.businessName || '',
    mobile: seller?.mobile || '',
    email: seller?.email || '',
    address: seller?.address || '',
    city: seller?.city || '',
    state: seller?.state || '',
    pincode: seller?.pincode || '',
    gstNumber: seller?.gstNumber || '',
    panNumber: seller?.panNumber || '',
    bankName: seller?.bankName || '',
    accountNumber: seller?.accountNumber || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateSeller(formData);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  if (!seller) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  // Get display name for header
  const getDisplayName = () => {
    if (formData.fullName && formData.fullName !== 'Seller') return formData.fullName;
    if (formData.businessName) return formData.businessName;
    return 'Seller';
  };

  const InfoRow = ({ icon: Icon, label, value, field }) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100">
      <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon size={16} className="text-orange-600" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-gray-400">{label}</p>
        {isEditing && field ? (
          <input
            type="text"
            name={field}
            value={formData[field] || ''}
            onChange={handleChange}
            className="mt-1 w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm"
          />
        ) : (
          <p className="text-sm font-medium text-gray-800 mt-0.5">{value || 'Not provided'}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* ✅ BACK BUTTON TO DASHBOARD */}
        <button
          onClick={() => navigate('/seller/dashboard')}
          className="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition mb-4 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition" />
          <span className="text-sm">Back to Dashboard</span>
        </button>

        {/* Header with Profile Name */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-500 text-sm mt-1">
              {getDisplayName()} • View and manage your seller account
            </p>
          </div>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition ${
              isEditing 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
          >
            {isEditing ? <Save size={16} /> : <Edit2 size={16} />}
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">Verified</p>
                <p className="text-xs text-gray-500">Seller Account</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Building2 size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900 truncate max-w-[150px]">{formData.businessName || 'Business'}</p>
                <p className="text-xs text-gray-500">Business Name</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Shield size={20} className="text-purple-600" />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{formData.gstNumber ? '✓' : '✗'}</p>
                <p className="text-xs text-gray-500">GST Status</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-orange-50 to-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                <User size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{getDisplayName()}</h2>
                <p className="text-xs text-gray-500">
                  Member since {new Date(seller?.registeredAt || Date.now()).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <InfoRow icon={User} label="Full Name" value={formData.fullName} field="fullName" />
              <InfoRow icon={Building2} label="Business Name" value={formData.businessName} field="businessName" />
              <InfoRow icon={Phone} label="Mobile Number" value={formData.mobile} field="mobile" />
              <InfoRow icon={Mail} label="Email" value={formData.email} field="email" />
            </div>

            <h3 className="font-semibold text-gray-900 mt-6 mb-4">Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <InfoRow icon={MapPin} label="Address" value={formData.address} field="address" />
              <InfoRow icon={MapPin} label="City" value={formData.city} field="city" />
              <InfoRow icon={MapPin} label="State" value={formData.state} field="state" />
              <InfoRow icon={MapPin} label="Pincode" value={formData.pincode} field="pincode" />
            </div>

            <h3 className="font-semibold text-gray-900 mt-6 mb-4">Tax & Bank Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <InfoRow icon={FileText} label="GST Number" value={formData.gstNumber} field="gstNumber" />
              <InfoRow icon={Shield} label="PAN Number" value={formData.panNumber} field="panNumber" />
              <InfoRow icon={CreditCard} label="Bank Name" value={formData.bankName} field="bankName" />
              <InfoRow icon={CreditCard} label="Account Number" value={formData.accountNumber} field="accountNumber" />
            </div>
          </div>
        </div>

        {/* Back Button at Bottom */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/seller/home')}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-600 transition text-sm"
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellerProfile;