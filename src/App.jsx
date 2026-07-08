// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SellerProvider } from './contexts/SellerContext';
import { AdminProvider } from './contexts/AdminContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './admin/AdminProtectedRoute';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import SellerHeader from './components/SellerHeader';

// ✅ SAHI IMPORTS - Direct pages se
import SellerLogin from './pages/SellerLogin';
import SellerOnboarding from './pages/SellerOnboarding';
import SellerDetailsPage from './pages/SellerDetailsPage';
import SellerDashboard from './pages/SellerDashboard';
import SellerProfile from './pages/SellerProfile';
import SellerHome from './pages/SellerHome';
import SellerProduct from './pages/SellerProduct';
import SellerCatalogUpload from './pages/SellerCatalogUpload';
import SellerAddProduct from './pages/SellerAddProduct';
import SellerSingleCatelogupload from './pages/SellerSingleCatelogupload';
import SellerClaim from './pages/SellerClaim'; 
import Sellerpromotion from './pages/Sellerpromotion'; 
import SellerParticipationDetail from './pages/SellerParticipationDetail'; // ✅ ADDED - નવું પેજ અહીં ઈમ્પોર્ટ કર્યું

import './App.css';

function AppLayout({ children }) {
  return (
    <div>
      <SellerHeader />
      <main>{children}</main>
    </div>
  );
}

function App() {
  return (
    <SellerProvider>
      <AdminProvider>
        <Router>
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              }
            />

            {/* Seller Public Routes */}
            <Route path="/seller/login" element={<SellerLogin />} />
            <Route path="/seller/onboarding" element={<SellerOnboarding />} />
            <Route path="/seller/register-details" element={<SellerDetailsPage />} />

            {/* Seller Protected Routes */}
            <Route
              path="/seller/dashboard"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerDashboard />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/profile"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerProfile />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/home"
              element={
                <ProtectedRoute>
                  <SellerHome />
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/products"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerProduct />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/claim"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerClaim />  
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/add-product"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerAddProduct />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/promotion"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <Sellerpromotion />  
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* ✅ FIXED & ADDED - આ નવો પ્રોટેક્ટેડ રાઉટ ઉમેર્યો જેનાથી લિંક ઓપન થશે */}
            <Route
              path="/seller/promotion/detail"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerParticipationDetail />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/edit-product/:id"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerAddProduct />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/catalog"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerCatalogUpload />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/seller/Single-upload"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SellerSingleCatelogupload />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="/" element={<Navigate to="/seller/login" replace />} />
            <Route path="*" element={<Navigate to="/seller/login" replace />} />
          </Routes>
        </Router>
      </AdminProvider>
    </SellerProvider>
  );
}

export default App;