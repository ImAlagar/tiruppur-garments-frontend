// src/api/category.api.js
import api from "./axios";

// Named exports (for individual imports)
export const getCategories = (params = {}) => 
  api.get("/category", { params });

export const getSubcategories = (params = {}) => 
  api.get("/subcategory", { params });

export const getCategoryById = (id) => 
  api.get(`/category/${id}`);

// Default export (for categoryApi object)
const categoryApi = {
  getCategories,
  getSubcategories,
  getCategoryById,
  getProductsByCategory: (categoryId, params = {}) => 
    api.get(`/category/${categoryId}/products`, { params }),
  getProductsBySubcategory: (subcategoryId, params = {}) => 
    api.get(`/subcategory/${subcategoryId}/products`, { params }),
};

export default categoryApi;