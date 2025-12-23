import api from "./axios";

// Get all products
export const getProducts = () => api.get("/products");

// Search products (POST request)
export const searchProducts = ({ query = "", page = 1, limit = 12 }) =>
  api.get("/products/search", { params: { query, page, limit } });

// Get product by ID
export const getProductById = (id) => api.get(`/products/${id}`);

// Optional: get products by category
export const getProductsByCategory = (categoryId) =>
  api.get(`/products?categoryId=${categoryId}`);

// Optional: get products by subcategory
export const getProductsBySubcategory = (subcategoryId) =>
  api.get(`/products?subcategoryId=${subcategoryId}`);
