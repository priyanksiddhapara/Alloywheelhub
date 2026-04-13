import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Separate storage keys for user vs admin — they never interfere
const USER_TOKEN_KEY = 'userToken';
const ADMIN_TOKEN_KEY = 'adminToken';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);         // logged-in regular user
  const [adminUser, setAdminUser] = useState(null); // logged-in admin
  const [loading, setLoading] = useState(true);

  // On mount, restore both sessions
  useEffect(() => {
    const restore = async () => {
      const userToken = localStorage.getItem(USER_TOKEN_KEY);
      const adminToken = localStorage.getItem(ADMIN_TOKEN_KEY);

      const fetches = [];

      if (userToken) {
        fetches.push(
          axios.get(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${userToken}` } })
            .then(res => {
              const u = res.data.user;
              if (u?.role === 'user') setUser(u);
              else { localStorage.removeItem(USER_TOKEN_KEY); }
            })
            .catch(() => localStorage.removeItem(USER_TOKEN_KEY))
        );
      }

      if (adminToken) {
        fetches.push(
          axios.get(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${adminToken}` } })
            .then(res => {
              const u = res.data.user;
              if (u?.role === 'admin') setAdminUser(u);
              else { localStorage.removeItem(ADMIN_TOKEN_KEY); }
            })
            .catch(() => localStorage.removeItem(ADMIN_TOKEN_KEY))
        );
      }

      await Promise.allSettled(fetches);
      setLoading(false);
    };
    restore();
  }, []);

  // Set axios default header based on current page context
  // Admin pages use adminToken, user pages use userToken
  const getToken = () =>
    localStorage.getItem(USER_TOKEN_KEY) || localStorage.getItem(ADMIN_TOKEN_KEY);

  // Login — stores in correct key based on role
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      const { token: newToken, user: userData } = response.data;

      if (userData.role === 'admin') {
        localStorage.setItem(ADMIN_TOKEN_KEY, newToken);
        setAdminUser(userData);
      } else {
        localStorage.setItem(USER_TOKEN_KEY, newToken);
        // Also set as default axios header for user requests
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
        setUser(userData);
      }

      toast.success(`Welcome back, ${userData.name}!`);
      return { success: true, user: userData };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, userData);
      const { token: newToken, user: newUser } = response.data;

      localStorage.setItem(USER_TOKEN_KEY, newToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      setUser(newUser);

      toast.success('Account created successfully!');
      return { success: true, user: newUser };
    } catch (error) {
      const message = error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg || 'Registration failed';
      toast.error(message);
      return { success: false, message };
    }
  };

  // User logout — only clears user session, admin stays logged in
  const logout = () => {
    localStorage.removeItem(USER_TOKEN_KEY);
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    toast.success('Logged out successfully');
  };

  // Admin logout — only clears admin session, user stays logged in
  const adminLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setAdminUser(null);
    toast.success('Admin logged out');
  };

  const updateUser = (updatedData) => setUser(prev => ({ ...prev, ...updatedData }));

  // Expose admin token for admin API calls
  const getAdminToken = () => localStorage.getItem(ADMIN_TOKEN_KEY);
  const getUserToken = () => localStorage.getItem(USER_TOKEN_KEY);

  const value = {
    user,
    adminUser,
    login,
    register,
    logout,       // user logout
    adminLogout,  // admin logout
    updateUser,
    loading,
    isAuthenticated: !!user,
    isAdmin: !!adminUser,
    getAdminToken,
    getUserToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
