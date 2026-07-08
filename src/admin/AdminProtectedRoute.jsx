// src/admin/AdminProtectedRoute.jsx
import React from 'react';
// Navigate ka use hum user ko bina click kiye kisi doosre page par bhejne ke liye karte hain
import { Navigate } from 'react-router-dom';
// Admin ki login state (ki wo logged in hai ya nahi) check karne ke liye context hook use kiya
import { useAdmin } from '../contexts/AdminContext';

// children ka matlab hai wo saare components (jaise AdminDashboard) jo is route ke andar band hain
const AdminProtectedRoute = ({ children }) => {
  // Context se do cheezein nikaali: 
  // 1. isAuthenticated (True/False ki login hai ya nahi)
  // 2. loading (True/False ki kya abhi database se checking chal rahi hai)
  const { isAuthenticated, loading } = useAdmin();

  // ==========================================
  // 1. LOADING STATE (Jab tak status check ho raha hai)
  // ==========================================
  // Agar app abhi check kar rahi hai ki user admin hai ya nahi, toh beech mein ek ghumta hua spinner dikhao
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        {/* Tailwind ki animate-spin class is circle ko gol-gol ghumati hai */}
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  // ==========================================
  // 2. SECURITY CHECK (Agar login nahi hai)
  // ==========================================
  // Agar checking khatam ho gayi aur pata chala ki user logged in NAHI hai (isAuthenticated is false)
  if (!isAuthenticated) {
    // Toh use dhakke maar ke wapas '/admin/login' page par bhej do
    // 'replace' ka matlab hai ki user browser ka 'Back' button daba kar wapas andar nahi aa sakta
    return <Navigate to="/admin/login" replace />;
  }

  // ==========================================
  // 3. ACCESS GRANTED (Agar sab sahi hai)
  // ==========================================
  // Agar user successfully logged in hai, toh guard use salute maarke andar jaane dega (children render karega)
  return children;
};

export default AdminProtectedRoute; // ✅ Isko export kiya taaki App.jsx ya routes file mein isse baaki pages ko wrap kar sakein