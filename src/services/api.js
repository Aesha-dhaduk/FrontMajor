import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:9090',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/log';
    }
    return Promise.reject(error);
  }
);

// API Services
export const adminAPI = {
  // Dashboard API
  getDashboardStats: () => api.get('/dashboard/stats'),
  getRecentOrders: () => api.get('/dashboard/recent-orders'),
  getPopularItems: () => api.get('/dashboard/popular-items'),
  
  // Users API
  getUsers: (page = 1, limit = 10, search = '') => {
    let url = `/user?page=${page}&limit=${limit}`;
    if (search) url += `&search=${search}`;
    console.log('Making API call to:', url);
    return api.get(url);
  },
  getUserById: (id) => api.get(`/user/${id}`),
  createUser: (userData) => api.post('/user', userData),
  updateUser: (id, userData) => api.put(`/user/${id}`, userData),
  deleteUser: (id) => api.delete(`/user/${id}`),
  
  // Products API
  getProducts: (page = 1, limit = 12, search = '', category = '') => 
    api.get('/products', { params: { page, limit, search, category } }),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach(key => {
      if (key === 'image' && productData[key] instanceof File) {
        formData.append(key, productData[key]);
      } else {
        formData.append(key, productData[key]);
      }
    });
    return api.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  updateProduct: (id, productData) => {
    const formData = new FormData();
    Object.keys(productData).forEach(key => {
      if (key === 'image' && productData[key] instanceof File) {
        formData.append(key, productData[key]);
      } else {
        formData.append(key, productData[key]);
      }
    });
    return api.put(`/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  deleteProduct: (id) => api.delete(`/products/${id}`),
  toggleProductAvailability: (id) => api.patch(`/products/${id}/toggle-availability`),
  
  // Reservations API
  getReservations: (page = 1, limit = 10, search = '', status = '') => 
    api.get('/reservations', { params: { page, limit, search, status } }),
  getReservationById: (id) => api.get(`/reservations/${id}`),
  createReservation: (reservationData) => api.post('/reservations', reservationData),
  updateReservation: (id, reservationData) => api.put(`/reservations/${id}`, reservationData),
  confirmReservation: (id) => api.patch(`/reservations/${id}/confirm`),
  cancelReservation: (id) => api.patch(`/reservations/${id}/cancel`),
  deleteReservation: (id) => api.delete(`/reservations/${id}`),
  
  // Contact Messages API
  getMessages: (page = 1, limit = 10, search = '', status = '') => 
    api.get('/messages', { params: { page, limit, search, status } }),
  getMessageById: (id) => api.get(`/messages/${id}`),
  markMessageAsRead: (id) => api.patch(`/messages/${id}/read`),
  deleteMessage: (id) => api.delete(`/messages/${id}`),
  replyToMessage: (id, replyData) => api.post(`/messages/${id}/reply`, replyData),
  
  // Cart API
  getCartItems: (page = 1, limit = 10, search = '') => 
    api.get('/cart', { params: { page, limit, search } }),
  updateCartItemQuantity: (id, quantity) => api.patch(`/cart/${id}`, { quantity }),
  removeCartItem: (id) => api.delete(`/cart/${id}`),
  clearCart: () => api.delete('/cart'),
  
  // Reports API
  getSalesReport: (startDate, endDate) => 
    api.get('/reports/sales', { params: { startDate, endDate } }),
  getInventoryReport: () => api.get('/reports/inventory'),
  getStaffReport: () => api.get('/reports/staff'),
  
  // Settings API
  getRestaurantSettings: () => api.get('/settings/restaurant'),
  updateRestaurantSettings: (settings) => api.put('/settings/restaurant', settings),
};

export default api;
