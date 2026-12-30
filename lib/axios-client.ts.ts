// lib/axios-client.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import toast from "react-hot-toast";
import {
  ensureFreshAccessToken,
  getAccessToken,
  refreshSession,
} from "@/lib/auth-session";
import { Api } from "@/config/api";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  async (config) => {
    const token = (await ensureFreshAccessToken()) || getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosClient.interceptors.response.use(
  (response) => {
    if (response.data?.message) {
      toast.success(response.data.message);
    }

    return response;
  },
  async (error: AxiosError<{ message?: string }>) => {
    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;
    const requestUrl = original?.url || "";
    const isRefreshCall = requestUrl.includes(Api.auth.refresh);

    if (status === 401 && original && !original._retry && !isRefreshCall) {
      original._retry = true;
      const token = await refreshSession();

      if (token) {
        original.headers.Authorization = `Bearer ${token}`;
        return axiosClient(original);
      }

      toast.error("نشست شما تمام شده است، دوباره وارد شوید");
      return Promise.reject(error);
    }

    const message = error.response?.data?.message || "خطایی رخ داده است";
    toast.error(message);

    return Promise.reject(error);
  },
);
