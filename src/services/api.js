import axios from 'axios';

const API_BASE = 'http://localhost:5001/api';

export const api = {
  // Products
  getProducts: () => axios.get(`${API_BASE}/products`),
  getProduct: (id) => axios.get(`${API_BASE}/products/${id}`),
  getCategories: () => axios.get(`${API_BASE}/products/categories/list`),
  getProductsByCategory: (category) => axios.get(`${API_BASE}/products/category/${category}`),
  createProduct: (productData) => axios.post(`${API_BASE}/products`, productData),
  updateProduct: (id, productData) => axios.put(`${API_BASE}/products/${id}`, productData),
  deleteProduct: (id) => axios.delete(`${API_BASE}/products/${id}`),

  // Orders
  getOrders: (token) => axios.get(`${API_BASE}/orders`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getOrder: (id, token) => axios.get(`${API_BASE}/orders/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getUserOrders: (token) => axios.get(`${API_BASE}/orders/my-orders`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  createOrder: (orderData, token) => axios.post(`${API_BASE}/orders`, orderData, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateOrder: (id, orderData, token) => axios.put(`${API_BASE}/orders/${id}`, orderData, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  cancelOrder: (id, token) => axios.delete(`${API_BASE}/orders/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  }),

  // Users
  getUsers: (token) => axios.get(`${API_BASE}/users`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateUser: (id, userData, token) => axios.put(`${API_BASE}/users/${id}`, userData, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  deleteUser: (id, token) => axios.delete(`${API_BASE}/users/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
};