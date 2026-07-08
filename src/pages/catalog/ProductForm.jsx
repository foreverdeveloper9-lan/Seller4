// 📁 File: src/pages/seller/catalog/ProductForm.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, X, Upload, Save, Send } from 'lucide-react';

function ProductForm({ category, subCategory, onSave, onCancel }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Details
    gst: '',
    hsn: '',
    netWeight: '',
    styleCode: '',
    productName: '',
    size: '',
    
    // Product Details
    batteryChargeTime: '',
    bluetoothRange: '',
    chargeable: '',
    chargingType: '',
    
    // Images
    frontView: null,
    sideView: null,
    playTime: null,
    waterResistant: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (field, file) => {
    setFormData(prev => ({ ...prev, [field]: file }));
  };

  const handleSubmit = () => {
    // Submit logic
    onSave(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="w-full max-w-7xl mx-auto bg-white flex-1 flex flex-col shadow-sm">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button onClick={onCancel} className="p-1 rounded-lg hover:bg-orange-50 transition">
              <ChevronLeft size={20} className="text-gray-500 hover:text-orange-600" />
            </button>
            <div>
              <h1 className="text-base font-bold text-gray-900">Add Single Catalog</h1>
              <p className="text-[10px] text-orange-600 font-semibold uppercase tracking-wider">
                {category} {subCategory && `› ${subCategory}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-xs text-gray-500 hover:text-orange-600 transition">
              Need Help?
            </button>
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shadow-sm">VH</div>
          </div>
        </div>

        {/* Step Progress */}
        <div className="px-6 py-3 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-orange-600' : 'text-gray-400'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}>1</div>
              <span className="text-sm font-medium">Select Category</span>
            </div>
            <div className="w-12 h-px bg-gray-300" />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-orange-600' : 'text-gray-400'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-orange-600 text-white' : 'bg-gray-200'}`}>2</div>
              <span className="text-sm font-medium">Add Product Details</span>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Step 1: Category Selection */}
            {step === 1 && (
              <div>
                <h2 className="text-sm font-bold text-gray-900 mb-4">Select Category</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="border border-gray-200 rounded-xl p-4 hover:border-orange-400 transition cursor-pointer">
                    <p className="text-sm font-medium text-gray-800">Bluetooth Headphones</p>
                    <p className="text-xs text-gray-400">Consumer Electronics</p>
                  </div>
                </div>
                
                <button
                  onClick={() => setStep(2)}
                  className="mt-6 px-6 py-2.5 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:bg-orange-700 transition"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Step 2: Product Details */}
            {step === 2 && (
              <div>
                <h2 className="text-sm font-bold text-gray-900 mb-4">Add Product Details</h2>
                
                {/* GST & HSN */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">GST *</label>
                    <select
                      name="gst"
                      value={formData.gst}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    >
                      <option value="">Select</option>
                      <option value="5%">5%</option>
                      <option value="12%">12%</option>
                      <option value="18%">18%</option>
                      <option value="28%">28%</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">HSN Code *</label>
                    <select
                      name="hsn"
                      value={formData.hsn}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    >
                      <option value="">Select</option>
                      <option value="85183000">85183000 - Headphones</option>
                      <option value="85182200">85182200 - Speakers</option>
                      <option value="62041919">62041919 - Sarees</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Net Weight (gms) *</label>
                    <input
                      type="text"
                      name="netWeight"
                      value={formData.netWeight}
                      onChange={handleChange}
                      placeholder="Enter Net Weight (gms)"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Style Code / Product ID</label>
                    <input
                      type="text"
                      name="styleCode"
                      value={formData.styleCode}
                      onChange={handleChange}
                      placeholder="Enter Style Code"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Product Name *</label>
                    <input
                      type="text"
                      name="productName"
                      value={formData.productName}
                      onChange={handleChange}
                      placeholder="Enter Product Name"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Size *</label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                    >
                      <option value="">Select</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                      <option value="Free Size">Free Size</option>
                      <option value="One Size">One Size</option>
                    </select>
                  </div>
                </div>

                {/* Product Details Section */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Product Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Battery Charge Time</label>
                      <select
                        name="batteryChargeTime"
                        value={formData.batteryChargeTime}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                      >
                        <option value="">Select</option>
                        <option value="1hr">1 hour</option>
                        <option value="2hr">2 hours</option>
                        <option value="3hr">3 hours</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Bluetooth Range</label>
                      <select
                        name="bluetoothRange"
                        value={formData.bluetoothRange}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                      >
                        <option value="">Select</option>
                        <option value="10m">10 meters</option>
                        <option value="20m">20 meters</option>
                        <option value="30m">30 meters</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Chargeable</label>
                      <select
                        name="chargeable"
                        value={formData.chargeable}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                      >
                        <option value="">Select</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Charging Type</label>
                      <select
                        name="chargingType"
                        value={formData.chargingType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 text-sm bg-gray-50"
                      >
                        <option value="">Select</option>
                        <option value="Type-C">Type-C</option>
                        <option value="Micro USB">Micro USB</option>
                        <option value="Lightning">Lightning</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Image Upload Section */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Product Images</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <ImageUploadField
                      label="Front View *"
                      description="Add clear image"
                      onUpload={(file) => handleImageUpload('frontView', file)}
                    />
                    <ImageUploadField
                      label="Side View *"
                      description="Add a clear back view of the product"
                      onUpload={(file) => handleImageUpload('sideView', file)}
                    />
                    <ImageUploadField
                      label="Play Time"
                      description="Add to know playtime"
                      onUpload={(file) => handleImageUpload('playTime', file)}
                    />
                    <ImageUploadField
                      label="Water Resistant"
                      description="Add to know Water Resistant"
                      onUpload={(file) => handleImageUpload('waterResistant', file)}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex gap-3">
                  <button
                    onClick={onCancel}
                    className="px-6 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 py-2.5 bg-orange-600 text-white text-sm font-semibold rounded-lg hover:bg-orange-700 transition flex items-center justify-center gap-2"
                  >
                    <Save size={16} /> Save and Go Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
                  >
                    <Send size={16} /> Submit Catalog
                  </button>
                </div>

                {/* GST Verification */}
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield size={18} className="text-yellow-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-800">GSTIN Verification Pending</p>
                      <p className="text-xs text-gray-500">OTP will be sent to your GSTIN registered mobile number to verify</p>
                    </div>
                  </div>
                  <button className="px-4 py-1.5 bg-yellow-600 text-white text-xs font-semibold rounded-lg hover:bg-yellow-700 transition">
                    Verify GSTIN
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 bg-white flex items-center justify-between">
          <p className="text-[10px] text-gray-400 font-medium">VeloraHub • <span className="text-orange-600">SHOP MORE. LIVE BETTER.</span></p>
          <p className="text-[10px] text-gray-400">v1.0 • {new Date().getFullYear()}</p>
        </div>

      </div>
    </div>
  );
}

// ============================================
// 🖼️ Image Upload Field
// ============================================

const ImageUploadField = ({ label, description, onUpload }) => {
  const [preview, setPreview] = useState(null);
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onUpload(file);
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50/50">
      <p className="text-xs font-semibold text-gray-700">{label}</p>
      <p className="text-[10px] text-gray-400 mb-2">{description}</p>
      <div className="relative">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-orange-400 transition">
          {preview ? (
            <img src={preview} alt={label} className="h-16 w-16 object-cover mx-auto rounded-lg" />
          ) : (
            <>
              <Upload size={20} className="text-gray-300 mx-auto" />
              <p className="text-[10px] text-gray-400 mt-1">Add clear image</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductForm;