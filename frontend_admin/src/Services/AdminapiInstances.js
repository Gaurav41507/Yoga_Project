// src/Services/AdminapiInstances.js
import axios from "axios";

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:3000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("Admintoken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default adminApi;
