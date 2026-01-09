import axios from 'axios';

// Test backend connectivity
export const testBackendConnection = async () => {
  try {
    const response = await axios.get('http://localhost:9090/test');
    console.log('✅ Backend connection test successful:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Backend connection test failed:', error.message);
    return false;
  }
};

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:9090', // Force backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    console.log('🌐 API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
      headers: config.headers
    });
    
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor to log responses
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', {
      status: response.status,
      statusText: response.statusText,
      url: response.config.url,
      data: response.data
    });
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      message: error.message,
      data: error.response?.data
    });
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
    console.log('🔧 API Service: Creating product...');
    console.log('🌐 Base URL: http://localhost:9090');
    console.log('🎯 Endpoint: /products/add');
    console.log('📋 Full URL will be: http://localhost:9090/products/add');
    
    // If productData is already a FormData, use it directly
    // Otherwise, create a new FormData from the object
    let formData;
    if (productData instanceof FormData) {
      formData = productData;
      console.log('📋 Using provided FormData');
    } else {
      formData = new FormData();
      Object.keys(productData).forEach(key => {
        if (key === 'image' && productData[key] instanceof File) {
          formData.append(key, productData[key]);
          console.log(`📎 Adding file: ${key}`, productData[key].name);
        } else {
          formData.append(key, productData[key]);
          console.log(`📝 Adding field: ${key}`, productData[key]);
        }
      });
    }
    
    console.log('🌐 Making POST request to /products/add');
    
    return api.post('/products/add', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  deleteProduct: (id) => api.delete(`/products/${id}`),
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
  
  // Cart API (authenticated user)
  getCart: () => api.get('/cart'),
  addToCart: (productId, quantity = 1) =>
    api.post('/cart/add', { productId, quantity }),
  updateCartItemQuantity: (productId, quantity) =>
    api.put(`/cart/${productId}`, { quantity }),
  removeCartItem: (productId) => api.delete(`/cart/${productId}`),
  clearCart: () => api.delete('/cart/clear'),
  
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
