// src/pages/SellerDetailsPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';
import { checkSellerUniqueness, saveSeller } from '../services/indexedDB';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  FileText, 
  CreditCard,
  Building2,
  User,
  MapPin,
  Banknote,
  AlertCircle
} from 'lucide-react';


const SellerDetailsPage = () => {
  const navigate = useNavigate();
  const { seller, updateSeller } = useSeller();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Business Details
    fullName: seller?.fullName || '',
    businessName: seller?.businessName || '',
    email: seller?.email || '',
    address: seller?.address || '',
    city: seller?.city || '',
    state: seller?.state || '',
    pincode: seller?.pincode || '',
    gstType: seller?.gstType || 'regular',
    gstNumber: seller?.gstNumber || '',
    enrolmentId: seller?.enrolmentId || '',
    panNumber: seller?.panNumber || '',
    // Bank Details
    accountName: seller?.accountName || '',
    accountNumber: seller?.accountNumber || '',
    ifsc: seller?.ifsc || '',
    bankName: seller?.bankName || ''
  });

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = async () => {
    if (step === 1) {
      // Validate Business Details
      if (!formData.fullName) {
        alert('Please enter your full name');
        return;
      }
      if (!formData.businessName) {
        alert('Please enter business name');
        return;
      }
      if (!formData.email) {
        alert('Please enter email address');
        return;
      }
      if (!formData.address || !formData.city || !formData.state || !formData.pincode) {
        alert('Please enter complete address');
        return;
      }
      if (!formData.panNumber) {
        alert('Please enter PAN number');
        return;
      }
      if (formData.gstType === 'regular' && !formData.gstNumber) {
        alert('Please enter GST number');
        return;
      }
      if (formData.gstType === 'non-gst' && !formData.enrolmentId) {
        alert('Please enter Enrolment ID/UIN');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // Validate Bank Details
      if (!formData.accountName) {
        alert('Please enter account holder name');
        return;
      }
      if (!formData.accountNumber) {
        alert('Please enter account number');
        return;
      }
      if (!formData.ifsc) {
        alert('Please enter IFSC code');
        return;
      }
      if (!formData.bankName) {
        alert('Please enter bank name');
        return;
      }
      
      // ✅ Check for duplicates in IndexedDB (Mobile check removed)
      const sellerDataToCheck = {
        // mobile: seller?.mobile,  // ✅ REMOVED - Mobile number check hata diya
        gstNumber: formData.gstNumber,
        panNumber: formData.panNumber,
        accountNumber: formData.accountNumber
      };
      
      const uniquenessCheck = await checkSellerUniqueness(sellerDataToCheck, seller?.id);
      
      if (!uniquenessCheck.isUnique) {
        const fieldNames = {
          // mobile: 'Mobile Number',  // ✅ REMOVED
          gstNumber: 'GST Number',
          panNumber: 'PAN Number',
          accountNumber: 'Bank Account'
        };
        alert(`❌ This ${fieldNames[uniquenessCheck.duplicateField]} is already registered by another seller!`);
        return;
      }
      
      // ✅ Prepare complete seller data with password
      const completeSellerData = {
        ...seller,
        fullName: formData.fullName,
        businessName: formData.businessName,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        gstType: formData.gstType,
        gstNumber: formData.gstNumber,
        enrolmentId: formData.enrolmentId,
        panNumber: formData.panNumber,
        accountName: formData.accountName,
        accountNumber: formData.accountNumber,
        ifsc: formData.ifsc,
        bankName: formData.bankName,
        password: seller?.password || seller?.mobile?.slice(-4) || formData.mobile?.slice(-4) || '1234',
        isComplete: true,
        completedAt: new Date().toISOString()
      };
      
      // ✅ Save to IndexedDB
      try {
        const savedSeller = await saveSeller(completeSellerData);
        
        // Update context with saved seller
        updateSeller(savedSeller);
        
        // Store in localStorage for session
        localStorage.setItem('currentSellerId', savedSeller.id);
        localStorage.setItem('seller', JSON.stringify(savedSeller));
        
        navigate('/seller/home');
      } catch (error) {
        console.error('Save error:', error);
        alert('Error saving seller data. Please try again.');
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate('/seller/onboarding');
    }
  };

  const displayName = formData.fullName || formData.businessName || seller?.mobile || 'Seller';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Profile</h1>
          <p className="text-gray-500 mt-1">Welcome, {displayName}! Let's setup your seller account</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className={`h-2 flex-1 rounded-l-full ${step >= 1 ? 'bg-orange-600' : 'bg-gray-200'}`} />
            <div className={`h-2 flex-1 rounded-r-full ${step >= 2 ? 'bg-orange-600' : 'bg-gray-200'}`} />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span className={step >= 1 ? 'text-orange-600 font-semibold' : ''}>Business Details</span>
            <span className={step >= 2 ? 'text-orange-600 font-semibold' : ''}>Bank Details</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          
          {/* STEP 1: Business Details */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Building2 size={20} className="text-orange-600" /> Business Information
              </h2>
              
              <div className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={e => updateField('fullName', e.target.value)}
                      placeholder="Dhruvkumar Patel"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Business Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Business Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={e => updateField('businessName', e.target.value)}
                      placeholder="Your Shop/Business Name"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => updateField('email', e.target.value)}
                    placeholder="dhruvkumar@example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                  />
                </div>

                {/* Address Section */}
                <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                    <MapPin size={16} /> Pickup Address <span className="text-red-500">*</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={formData.address}
                    onChange={e => updateField('address', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={e => updateField('city', e.target.value)}
                      className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={formData.state}
                      onChange={e => updateField('state', e.target.value)}
                      className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Pincode"
                      value={formData.pincode}
                      onChange={e => updateField('pincode', e.target.value)}
                      className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 bg-white"
                    />
                  </div>
                </div>

                {/* GST Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    GST Type <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'regular', label: 'Regular GST' },
                      { value: 'composition', label: 'Composition' },
                      { value: 'non-gst', label: 'Non-GST' }
                    ].map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => updateField('gstType', type.value)}
                        className={`py-2.5 rounded-xl border-2 font-medium transition ${
                          formData.gstType === type.value
                            ? 'border-orange-600 bg-orange-50 text-orange-600'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Conditional GST/Enrolment Field */}
                {formData.gstType === 'regular' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      GST Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FileText size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.gstNumber}
                        onChange={e => updateField('gstNumber', e.target.value)}
                        placeholder="22AAAAA1111A1Z1"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                )}

                {formData.gstType === 'non-gst' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Enrolment ID/UIN <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FileText size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={formData.enrolmentId}
                        onChange={e => updateField('enrolmentId', e.target.value)}
                        placeholder="Enter Enrolment ID"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                )}

                {/* PAN Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    PAN Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <FileText size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.panNumber}
                      onChange={e => updateField('panNumber', e.target.value)}
                      placeholder="ABCDE1234F"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Bank Details */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Banknote size={20} className="text-orange-600" /> Bank Details for Payouts
              </h2>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Account Holder Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.accountName}
                      onChange={e => updateField('accountName', e.target.value)}
                      placeholder="As per bank account"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Account Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <CreditCard size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={formData.accountNumber}
                      onChange={e => updateField('accountNumber', e.target.value)}
                      placeholder="Bank account number"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      IFSC Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.ifsc}
                      onChange={e => updateField('ifsc', e.target.value)}
                      placeholder="SBIN0012345"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Bank Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.bankName}
                      onChange={e => updateField('bankName', e.target.value)}
                      placeholder="State Bank of India"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-700 flex items-start gap-2">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-0.5">Important Note:</p>
                    <p>Bank account must be in the business/PAN holder's name for seamless payouts.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8 pt-4 border-t border-gray-100">
            <button
              onClick={handleBack}
              className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} /> Back
            </button>
            <button
              onClick={handleNext}
              className="flex-1 py-3 bg-orange-600 text-white rounded-xl font-medium hover:bg-orange-700 transition flex items-center justify-center gap-2"
            >
              {step === 2 ? 'Complete Registration' : 'Continue'} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerDetailsPage;