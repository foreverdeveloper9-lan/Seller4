// src/contexts/SellerContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { initializeDatabase, getAllSellers, getSellerById, saveSeller, updateSeller, isFieldUnique } from '../services/indexedDB';

const SellerContext = createContext();

export const useSeller = () => {
  const context = useContext(SellerContext);
  if (!context) {
    throw new Error('useSeller must be used within SellerProvider');
  }
  return context;
};

export const SellerProvider = ({ children }) => {
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(false);

  // Initialize IndexedDB on app start
  useEffect(() => {
    const init = async () => {
      try {
        await initializeDatabase();
        setDbReady(true);
        
        // Check if seller is already logged in from localStorage
        const storedSellerId = localStorage.getItem('currentSellerId');
        if (storedSellerId) {
          const sellerData = await getSellerById(parseInt(storedSellerId));
          if (sellerData) {
            setSeller(sellerData);
          }
        }
      } catch (error) {
        console.error('Failed to initialize database:', error);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Login function
  const login = async (sellerData, token) => {
    setSeller(sellerData);
    localStorage.setItem('currentSellerId', sellerData.id);
    localStorage.setItem('sellerToken', token);
  };

  // Logout function
  const logout = () => {
    setSeller(null);
    localStorage.removeItem('currentSellerId');
    localStorage.removeItem('sellerToken');
  };

  // ✅ Verify seller credentials (MOVED INSIDE CONTEXT)
  const verifySeller = async (mobile, password) => {
    try {
      const allSellers = await getAllSellers();
      const seller = allSellers.find(s => s.mobile === mobile);
      if (seller && seller.password === password) {
        return seller;
      }
      return null;
    } catch (error) {
      console.error('Verify seller error:', error);
      return null;
    }
  };

  // Register new seller
  const registerSeller = async (sellerData) => {
    try {
      // Check uniqueness
      const checks = [
        { field: 'mobile', value: sellerData.mobile },
        { field: 'gstNumber', value: sellerData.gstNumber },
        { field: 'panNumber', value: sellerData.panNumber },
        { field: 'accountNumber', value: sellerData.accountNumber }
      ];
      
      for (const check of checks) {
        if (check.value) {
          const isUnique = await isFieldUnique(check.field, check.value);
          if (!isUnique) {
            throw new Error(`${check.field} already exists`);
          }
        }
      }
      
      const newSeller = await saveSeller(sellerData);
      return newSeller;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  // Update seller profile
  const updateSellerProfile = async (updatedData) => {
    if (!seller) return;
    
    try {
      const updatedSeller = await updateSeller(seller.id, { ...seller, ...updatedData });
      setSeller(updatedSeller);
      return updatedSeller;
    } catch (error) {
      console.error('Update error:', error);
      throw error;
    }
  };

  // ✅ Context value - added verifySeller
  const value = {
    seller,
    loading,
    dbReady,
    login,
    logout,
    verifySeller,        // ✅ ADDED
    registerSeller,
    updateSeller: updateSellerProfile,
    isAuthenticated: !!seller
  };

  return (
    <SellerContext.Provider value={value}>
      {children}
    </SellerContext.Provider>
  );
};