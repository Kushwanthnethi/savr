import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Add a request interceptor to include the token in all requests
api.interceptors.request.use(
  (config) => {
    // Get user from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token; // IMPORTANT: Assumes your token is stored as 'user.token'

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Use a default export
export default api;
