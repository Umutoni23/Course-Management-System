import axios from "axios";

const API = axios.create({
  baseURL: "https://student-management-system-backend.up.railway.app/api",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token =
    localStorage.getItem("token") || localStorage.getItem("accessToken");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;
