import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchProducts } from "../api/product.api";

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [searchResults, setSearchResults] = useState({ products: [], pagination: { total: 0 } });
  const [isSearchLoading, setIsSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const navigate = useNavigate();

  // Debounce the search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
      setPage(1); // reset page on new search
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch search results on debouncedQuery or page change
  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults({ products: [], pagination: { total: 0 } });
      setSearchError(null);
      setHasMore(false);
      return;
    }

    const fetchSearchResults = async () => {
      setIsSearchLoading(true);
      setSearchError(null);

      try {
        const res = await searchProducts({ query: debouncedQuery, page, limit: 12 });
        if (res.data?.success) {
          const { products, pagination } = res.data.data;

          setSearchResults(prev => ({
            products: page === 1 ? products : [...prev.products, ...products],
            pagination,
          }));

          setHasMore(page < pagination.pages);
        } else {
          setSearchResults({ products: [], pagination: { total: 0 } });
          setHasMore(false);
        }
      } catch (err) {
        console.error("Search API Error:", err);
        setSearchError(err);
        setHasMore(false);
      } finally {
        setIsSearchLoading(false);
      }
    };

    fetchSearchResults();
  }, [debouncedQuery, page]);

  // Recent searches stored in localStorage
  const getRecentSearches = () => {
    try {
      return JSON.parse(localStorage.getItem("recentSearches") || "[]");
    } catch {
      return [];
    }
  };

  const addToRecentSearches = (query) => {
    if (!query.trim()) return;
    const recent = getRecentSearches();
    const updated = [query.trim(), ...recent.filter((q) => q.toLowerCase() !== query.trim().toLowerCase())].slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const clearRecentSearches = () => localStorage.removeItem("recentSearches");

  // Handle search submit
  const handleSearch = (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;

    addToRecentSearches(searchQuery.trim());
    navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  // Navigate to a product detail
  const handleProductClick = (product) => {
    if (!product?.id) return;
    navigate(`/collections/${product.id}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  // View all results page
  const handleViewAllResults = () => {
    if (!searchQuery.trim()) return;
    addToRecentSearches(searchQuery.trim());
    navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  // Load more products
  const loadMore = () => {
    if (hasMore) setPage(prev => prev + 1);
  };

  return {
    searchQuery,
    setSearchQuery,
    searchOpen,
    setSearchOpen,
    searchResults,
    isSearchLoading,
    searchError,
    recentSearches: getRecentSearches(),
    clearRecentSearches,
    handleSearch,
    handleProductClick,
    handleViewAllResults,
    hasMore,
    loadMore,
  };
};
