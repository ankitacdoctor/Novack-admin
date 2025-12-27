import axios from 'axios';

const API = axios.create({
  baseURL: `${process.env.REACT_APP_API_BASE_URL}/admin`,
  withCredentials: true,
});

// AUTH
export const adminLogin = (data) => API.post('/login', data);
export const verifyOtp = (data) => API.post('/verify-otp', data);
export const resendOtp = (data) => API.post('/resend-otp');
export const refreshToken = () => API.get('/refresh');

// ADMIN
export const getAdminProfile = (id) => API.get(`/profile/${id}`);
export const getAllAdmins = () => API.get('/all');
export const updateAdmin = (id, data) => API.put(`/update/${id}`, data);
export const deleteAdmin = (id) => API.delete(`/${id}`);
