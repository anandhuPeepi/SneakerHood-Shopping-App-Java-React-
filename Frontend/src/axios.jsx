import axios from "axios";

const API = axios.create({
  baseURL: "/api",
});

// Before every request: if we are logged in, attach the token
API.interceptors.request.use((config) => {
  const saved = localStorage.getItem("auth");
  if (saved) {
    const { token } = JSON.parse(saved);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;