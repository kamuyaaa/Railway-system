import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Your backend URL
});

// Add request interceptor for auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchTrains = (params) => API.get('/trains', { params });
export const createBooking = (bookingData) => API.post('/bookings', bookingData);
export const getMyBookings = () => API.get('/bookings/my-bookings');
export const cancelBooking = (id) => API.patch(`/bookings/${id}/cancel`);

// Admin endpoints
export const createTrain = (trainData) => API.post('/trains', trainData);
export const updateTrain = (id, trainData) => API.put(`/trains/${id}`, trainData);
export const cancelTrain = (id) => API.patch(`/trains/${id}/cancel`);
export const getRevenueReport = (params) => API.get('/reports/revenue', { params });
export const getTrainUtilization = (params) => API.get('/reports/train-utilization', { params });

export default API;