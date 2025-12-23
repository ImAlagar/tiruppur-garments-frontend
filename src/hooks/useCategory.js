// src/hooks/useCategory.js
import { useState, useEffect, useCallback } from 'react';
import { categoryApi } from '../api/category.api';

export const useCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all categories with subcategories and products
  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // First, get all categories
      const categoriesResponse = await categoryApi.getCategories();
      
      if (categoriesResponse.data.success) {
        // Filter only active categories
        const activeCategories = categoriesResponse.data.data.filter(
          category => category.isActive === true
        );
        
        // For each category, we'll fetch subcategories with products
        // (Note: The subcategory API already includes products)
        const subcategoriesResponse = await categoryApi.getSubcategories();
        
        if (subcategoriesResponse.data.success) {
          // Group subcategories by category
          const subcategoriesByCategory = {};
          
          subcategoriesResponse.data.data.forEach(subcategory => {
            const categoryId = subcategory.categoryId;
            if (!subcategoriesByCategory[categoryId]) {
              subcategoriesByCategory[categoryId] = [];
            }
            
            // Only include subcategories with products
            if (subcategory.products && subcategory.products.length > 0) {
              subcategoriesByCategory[categoryId].push(subcategory);
            }
          });
          
          // Attach subcategories to categories
          const enrichedCategories = activeCategories.map(category => ({
            ...category,
            subcategories: subcategoriesByCategory[category.id] || []
          }));
          
          // Filter categories that have subcategories with products
          const categoriesWithProducts = enrichedCategories.filter(
            category => category.subcategories.length > 0
          );
          
          setCategories(categoriesWithProducts);
        }
      } else {
        throw new Error('Failed to fetch categories');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching categories');
      console.error('Category fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    categories,
    loading,
    error,
    refreshCategories: fetchCategories,
  };
};