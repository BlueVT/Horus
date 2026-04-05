// src/api/axios.ts
import axios from "axios";

const instance = axios.create({
  baseURL: "https://horus.discovery.cs.vt.edu/",
  headers: {
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  config.headers = config.headers ?? {};

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

export default instance;
