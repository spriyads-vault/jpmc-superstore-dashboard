import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiResponse } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";

export function useSalesData<T>(endpoint: string, region: string = "All") {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);

    const url =
      region && region !== "All"
        ? `${API_BASE}/${endpoint}?region=${encodeURIComponent(region)}`
        : `${API_BASE}/${endpoint}`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json() as Promise<ApiResponse<T>>;
      })
      .then((body) => {
        if (!controller.signal.aborted) setData(body.data);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
  }, [endpoint, region]);

  useEffect(() => {
    fetchData();
    return () => controllerRef.current?.abort();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
