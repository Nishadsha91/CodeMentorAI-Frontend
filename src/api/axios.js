// // src/api/axios.js
// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Attach token automatically
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("access_token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default axiosInstance;


// src/api/axios.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// PUBLIC ROUTES (NO TOKEN REQUIRED)
const PUBLIC_ENDPOINTS = [
  "auth/register/",
  "auth/login/",
  "auth/forgot-password/",
  "auth/reset-password/",
  "auth/google/login/",
  "auth/github/login/",
];

axiosInstance.interceptors.request.use(
  (config) => {
    // ❗ If endpoint is public → remove token
    if (PUBLIC_ENDPOINTS.some((url) => config.url.includes(url))) {
      delete config.headers.Authorization;
      return config;
    }

    // ✔ Otherwise attach token
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
