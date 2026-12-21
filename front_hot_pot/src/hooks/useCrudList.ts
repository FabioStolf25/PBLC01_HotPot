import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";

export function useCrudList<T extends { id: string }>(basePath: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<T[]>(basePath);
      setItems(response.data);
    } catch {
      setError("Não foi possível carregar os dados.");
    } finally {
      setLoading(false);
    }
  }, [basePath]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const fetchById = useCallback(
    async (id: string): Promise<T | null> => {
      try {
        const response = await api.get<T>(`${basePath}/${id}`);
        return response.data;
      } catch {
        return null;
      }
    },
    [basePath],
  );

  const update = useCallback(
    async (id: string, data: Partial<T>): Promise<T> => {
      const response = await api.put<T>(`${basePath}/${id}`, data);
      return response.data;
    },
    [basePath],
  );

  const remove = useCallback(
    async (id: string): Promise<void> => {
      await api.delete(`${basePath}/${id}`);
    },
    [basePath],
  );

  return { items, loading, error, fetchAll, fetchById, update, remove };
}
