import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const userApi = {
  addCar: (userId, data) => api.post(`/users/${userId}/cars`, data),
  getCars: (userId) => api.get(`/users/${userId}/cars`),
};

export const serviceApi = {
  createRequest: (data) => api.post('/service-requests', data),
  getUserRequests: (userId) => api.get(`/service-requests/user/${userId}`),
  getAllRequests: () => api.get('/service-requests/all'),
  updateStatus: (requestId, status) => api.put(`/service-requests/${requestId}/status`, { status }),
  sendThankYou: (requestId, message) => api.put(`/service-requests/${requestId}/thank-you`, { message }),

  archiveRequest: (requestId) => api.put(`/service-requests/${requestId}/archive`),
  updatePaymentStatus: (requestId, status) => api.put(`/service-requests/${requestId}/payment`, { status }),
};

export default api;
