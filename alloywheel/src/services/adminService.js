import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
});

export const adminService = {
  getDashboardStats: () =>
    axios.get(`${API_URL}/admin/dashboard`, getAuthHeader()).then(r => r.data),

  // Products
  getAllProducts: () =>
    axios.get(`${API_URL}/admin/products`, getAuthHeader()).then(r => r.data),

  createProduct: (data) =>
    axios.post(`${API_URL}/admin/products`, data, getAuthHeader()).then(r => r.data),

  updateProduct: (id, data) =>
    axios.put(`${API_URL}/admin/products/${id}`, data, getAuthHeader()).then(r => r.data),

  deleteProduct: (id) =>
    axios.delete(`${API_URL}/admin/products/${id}`, getAuthHeader()).then(r => r.data),

  // Orders
  getAllOrders: () =>
    axios.get(`${API_URL}/admin/orders`, getAuthHeader()).then(r => r.data),

  updateOrderStatus: (id, status) =>
    axios.put(`${API_URL}/admin/orders/${id}`, { status }, getAuthHeader()).then(r => r.data),

  deleteOrder: (id) =>
    axios.delete(`${API_URL}/admin/orders/${id}`, getAuthHeader()).then(r => r.data),

  // Users
  getAllUsers: () =>
    axios.get(`${API_URL}/admin/users`, getAuthHeader()).then(r => r.data),

  updateUserRole: (id, role) =>
    axios.put(`${API_URL}/admin/users/${id}`, { role }, getAuthHeader()).then(r => r.data),

  deleteUser: (id) =>
    axios.delete(`${API_URL}/admin/users/${id}`, getAuthHeader()).then(r => r.data),
};
