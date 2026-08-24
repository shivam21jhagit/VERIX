import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_URL.endsWith("/api")
    ? API_URL
    : `${API_URL}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("verix_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;