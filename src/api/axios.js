import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.100.216:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token-user");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token-user");
      localStorage.removeItem("user-role");

      window.location.href = "/admin-v1/Auth";
    }

    return Promise.reject(error);
  },
);

export default api;
