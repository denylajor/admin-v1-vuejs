import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.1.7:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request Interceptor
 * Menambahkan Bearer Token ke semua request
 */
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

/**
 * Response Interceptor
 * Handle token expired / unauthorized
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token-user");
      localStorage.removeItem("user-role");

      window.location.href = "/CRO/Auth";
    }

    return Promise.reject(error);
  },
);

export default api;
