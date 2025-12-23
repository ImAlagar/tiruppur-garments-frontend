import { useMemo } from "react";

export const useNormalizedCategories = (data) =>
  useMemo(() => {
    if (!data) return [];
    if (Array.isArray(data.data)) return data.data;
    if (Array.isArray(data.categories)) return data.categories;
    if (Array.isArray(data.data?.categories)) return data.data.categories;
    return [];
  }, [data]);
