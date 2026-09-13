import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:3000/api",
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

      if (window.location.pathname !== "/admin-v1/Auth") {
        window.location.href = "/admin-v1/Auth";
      }
    }

    return Promise.reject(error);
  },
);

export default api;
