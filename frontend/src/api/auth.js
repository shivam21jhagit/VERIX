import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const signup = (data) => api.post("/api/auth/signup", data).then((r) => r.data);
export const login = (data) => api.post("/auth/login", data).then((r) => r.data);
export const getMe = (token) =>
  api
    .get("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } })
    .then((r) => r.data);
