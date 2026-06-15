import axios from "axios";

export const API_URL = process.env.REACT_APP_API_URL || "https://polbuzzx-backend.onrender.com";

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
