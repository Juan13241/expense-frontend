"use client";
import Cookies from "js-cookie";
import axios from "axios";
import { API_URLS } from "./ApiConfig";

export const baseApi = axios.create({
  baseURL: API_URLS.Base,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ REQUEST INTERCEPTOR (TOKEN)
baseApi.interceptors.request.use(
  (config) => {
    const token = Cookies.get("jwt");

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR (ERRORES)
baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        const isLoginPage = window.location.pathname === "/login";

        if (!isLoginPage) {
          window.location.replace("/login");
        }
      }
    }

    return Promise.reject(error);
  }
);