import axios from "axios";

const API_BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for better error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Centralized error handling
    const message = error.response?.data?.message || error.message || "An unexpected error occurred";
    return Promise.reject({ message, status: error.response?.status });
  }
);

export default api;
