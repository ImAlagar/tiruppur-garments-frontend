// src/hooks/useCategories.js
import { useState, useEffect, useCallback, useMemo } from 'react';
import { getCategories, getSubcategories } from '../api/category.api';

const desiredOrder = [
  "Men", 
  "Women", 
  "Kids", 
  "Unisex", 
  "Customised Design", 
  "Exclusive Pre Order"
];

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [catRes, subRes] = await Promise.all([
        getCategories(),
        getSubcategories()
      ]);

      if (!catRes.data.success || !subRes.data.success) {
        throw new Error('Failed to fetch data');
      }

      // Filter active categories
      const activeCategories = catRes.data.data.filter(cat => cat.isActive);

      // Sort categories
      const sortedCategories = [...activeCategories].sort((a, b) => {
        const indexA = desiredOrder.indexOf(a.name);
        const indexB = desiredOrder.indexOf(b.name);
        if (indexA === -1 && indexB === -1) return 0;
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
      });

      // Filter active subcategories with products
      const activeSubcategories = subRes.data.data.filter(
        sub => sub.isActive && sub.products && sub.products.length > 0
      );

      setCategories(sortedCategories);
      setSubcategories(activeSubcategories);
      setError(null);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Memoize grouped data
  const subcategoriesByCategory = useMemo(() => {
    const grouped = {};
    subcategories.forEach(sub => {
      if (!grouped[sub.categoryId]) grouped[sub.categoryId] = [];
      grouped[sub.categoryId].push(sub);
    });
    return grouped;
  }, [subcategories]);

  const getAllProductsByCategory = useCallback((categoryId) => {
    const categorySubs = subcategoriesByCategory[categoryId] || [];
    return categorySubs.flatMap(sub => sub.products || []);
  }, [subcategoriesByCategory]);

  return {
    categories,
    subcategories,
    loading,
    error,
    getAllProductsByCategory,
    refreshCategories: fetchData,
  };
};