"use client";

import { axiosClient } from "@/lib/axios-client.ts";
import { useCallback, useEffect, useState } from "react";

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetchData<T = any>(url: string | null): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refresh, setRefresh] = useState(0);

  const refetch = useCallback(() => {
    setRefresh((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!url) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axiosClient.get(url);

        setData(response.data);
      } catch (error: any) {
        const message = error.response?.data?.message || "خطایی رخ داده است";

        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, refresh]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}
