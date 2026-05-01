import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (email, password, businessName, businessPhone) =>
    api.post('/auth/signup', { email, password, businessName, businessPhone }),
  
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  
  health: () =>
    api.get('/auth/health'),
};

export const webhookAPI = {
  sendEvent: (businessId, eventType, customerPhone, orderDetails, amount) =>
    api.post(`/webhook/event/${businessId}`, {
      eventType,
      customerPhone,
      orderDetails,
      amount,
    }),
};

export default api;
