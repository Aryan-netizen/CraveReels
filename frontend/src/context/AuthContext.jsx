import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userAuth, setUserAuth] = useState(null);
  const [foodPartnerAuth, setFoodPartnerAuth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Try to check user auth
      const userResponse = await axios.get('http://localhost:3000/api/auth/user/me', {
        withCredentials: true
      }).catch(() => null);

      if (userResponse?.data) {
        setUserAuth(userResponse.data);
      }

      // Try to check food partner auth
      const partnerResponse = await axios.get('http://localhost:3000/api/auth/food-partner/me', {
        withCredentials: true
      }).catch(() => null);

      if (partnerResponse?.data) {
        setFoodPartnerAuth(partnerResponse.data);
      }
    } catch (err) {
      console.error('Auth check error:', err);
    } finally {
      setLoading(false);
    }
  };

  // User Login
  const loginUser = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/user/login',
        { email, password },
        { withCredentials: true }
      );
      setUserAuth(response.data.user || response.data);
      setFoodPartnerAuth(null); // Clear food partner auth
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // User Register
  const registerUser = async (fullName, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/user/register',
        { fullName, email, password },
        { withCredentials: true }
      );
      setUserAuth(response.data.user || response.data);
      setFoodPartnerAuth(null); // Clear food partner auth
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // User Logout
  const logoutUser = async () => {
    setLoading(true);
    try {
      await axios.get('http://localhost:3000/api/auth/user/logout', {
        withCredentials: true
      }).catch(() => null);
      
      setUserAuth(null);
      setError(null);
      return { success: true };
    } catch (err) {
      console.error('Logout error:', err);
      setUserAuth(null);
      return { success: true }; // Still clear auth even if request fails
    } finally {
      setLoading(false);
    }
  };

  // Food Partner Login
  const loginFoodPartner = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/food-partner/login',
        { email, password },
        { withCredentials: true }
      );
      setFoodPartnerAuth(response.data.foodPartner || response.data);
      setUserAuth(null); // Clear user auth
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Food Partner Register
  const registerFoodPartner = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/food-partner/register',
        { name, email, password },
        { withCredentials: true }
      );
      setFoodPartnerAuth(response.data.foodPartner || response.data);
      setUserAuth(null); // Clear user auth
      return { success: true, data: response.data };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Food Partner Logout
  const logoutFoodPartner = async () => {
    setLoading(true);
    try {
      await axios.get('http://localhost:3000/api/auth/food-partner/logout', {
        withCredentials: true
      }).catch(() => null);
      
      setFoodPartnerAuth(null);
      setError(null);
      return { success: true };
    } catch (err) {
      console.error('Logout error:', err);
      setFoodPartnerAuth(null);
      return { success: true }; // Still clear auth even if request fails
    } finally {
      setLoading(false);
    }
  };

  // General logout (logs out whichever is logged in)
  const logout = async () => {
    if (userAuth) {
      return logoutUser();
    } else if (foodPartnerAuth) {
      return logoutFoodPartner();
    }
    return { success: true };
  };

  // Clear error
  const clearError = () => setError(null);

  const value = {
    // Auth state
    userAuth,
    foodPartnerAuth,
    loading,
    error,
    
    // Check if authenticated
    isUserAuthenticated: !!userAuth,
    isFoodPartnerAuthenticated: !!foodPartnerAuth,
    isAuthenticated: !!(userAuth || foodPartnerAuth),
    
    // Auth methods
    loginUser,
    registerUser,
    logoutUser,
    loginFoodPartner,
    registerFoodPartner,
    logoutFoodPartner,
    logout,
    checkAuthStatus,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
