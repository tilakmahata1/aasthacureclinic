import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
});

export const contactAPI = {
  send: (data) => api.post('/contact/', data),
};

export const appointmentAPI = {
  book: (data) => api.post('/appointments/', data),
};

export default api;
