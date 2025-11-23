// // src/api/auth.js
// import axiosInstance from "./axios";

// // REGISTER USER
// // export const registerUser = async (formData) => {
// //   const response = await axiosInstance.post("auth/register/", formData);
// //   return response.data;
// // };

// export const registerUser = async (data) => {
//   try {
//     const response = await axiosInstance.post("auth/register/", data);
//     return response.data;
//   } catch (error) {
//     console.log("Register error:", error.response?.data);
//     throw error;
//   }
// };


// // LOGIN USER
// export const loginUser = async (credentials) => {
//   const response = await axiosInstance.post("auth/login/", credentials);

//   // Save tokens
//   localStorage.setItem("access_token", response.data.access);
//   localStorage.setItem("refresh_token", response.data.refresh);

//   return response.data;
// };

// // LOGOUT USER
// export const logoutUser = () => {
//   localStorage.removeItem("access_token");
//   localStorage.removeItem("refresh_token");
// };

// // GET USER PROFILE
// export const getProfile = async () => {
//   const response = await axiosInstance.get("auth/profile/");
//   return response.data;
// };

// // UPDATE PROFILE
// // UPDATE PROFILE
// export const updateProfile = async (data) => {
//   const response = await axiosInstance.patch("auth/profile/update/", data);
//   return response.data;
// };


// src/api/auth.js
import axiosInstance from "./axios";


// =========================
// REGISTER USER
// =========================
// export const registerUser = async (data) => {
//   try {
//     const response = await axiosInstance.post("auth/register/", data);
//     return response.data;
//   } catch (error) {
//     console.log("Register error:", error.response?.data);
//     throw error;
//   }
// };
export const registerUser = async (data) => {
  localStorage.removeItem("access_token");   // clear old token
  localStorage.removeItem("refresh_token");

  try {
    const response = await axiosInstance.post("auth/register/", data);
    return response.data;
  } catch (error) {
    console.log("Register error:", error.response?.data);
    throw error;
  }
};



// =========================
// LOGIN USER
// =========================
export const loginUser = async (credentials) => {
  // Clear old tokens first
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");

  const response = await axiosInstance.post("auth/login/", credentials);

  // Save tokens
  localStorage.setItem("access_token", response.data.access);
  localStorage.setItem("refresh_token", response.data.refresh);

  return response.data;
};


// =========================
// LOGOUT USER
// =========================
export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};


// =========================
// GET USER PROFILE
// =========================
export const getProfile = async () => {
  const response = await axiosInstance.get("auth/profile/");
  return response.data;
};


// =========================
// UPDATE PROFILE (multipart/form-data)
// =========================
export const updateProfile = async (data) => {
  const token = localStorage.getItem("access_token");

  const response = await axiosInstance.patch("auth/profile/update/", data, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`, // IMPORTANT
    },
  });

  return response.data;
};




