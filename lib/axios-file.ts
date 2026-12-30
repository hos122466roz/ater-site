import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import {
  ensureFreshAccessToken,
  getAccessToken,
  refreshSession,
} from "@/lib/auth-session";
import { Api } from "@/config/api";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const axiosFile = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

axiosFile.interceptors.request.use(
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

axiosFile.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;
    const requestUrl = original?.url || "";

    if (
      status === 401 &&
      original &&
      !original._retry &&
      !requestUrl.includes(Api.auth.refresh)
    ) {
      original._retry = true;
      const token = await refreshSession();

      if (token) {
        original.headers.Authorization = `Bearer ${token}`;
        return axiosFile(original);
      }
    }

    return Promise.reject(error);
  },
);
