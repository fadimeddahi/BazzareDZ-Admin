import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://mouloud.onrender.com", // replace with your backend base URL
  withCredentials: true, // if your backend uses cookies for auth/session
});

// Add request interceptor to include auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const adminUser = localStorage.getItem('adminUser');
    if (adminUser) {
      const userData = JSON.parse(adminUser);
      if (userData.token) {
        config.headers.Authorization = `Bearer ${userData.token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
