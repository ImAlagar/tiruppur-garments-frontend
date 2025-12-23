// src/components/categories/CategorySection.jsx
import React, { useMemo, useRef, useEffect, useState } from 'react';
import { useCategories } from '../../hooks/useCategories';
import ProductCard from './ProductCard';

const CategorySection = () => {
  const { 
    categories, 
    loading, 
    error,
    getAllProductsByCategory 
  } = useCategories();
  
  const [visibleCategories, setVisibleCategories] = useState(3);
  const observerRef = useRef();

  // Intersection Observer for lazy loading categories
  useEffect(() => {
    if (!categories?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const categoryId = entry.target.dataset.categoryId;
            // Load more categories when last one is visible
            if (parseInt(categoryId) === visibleCategories - 1) {
              setVisibleCategories(prev => Math.min(prev + 2, categories.length));
            }
          }
        });
      },
      { rootMargin: '100px' }
    );

    const elements = document.querySelectorAll('[data-category]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [categories, visibleCategories]);

  // Memoize processed categories for performance
  const processedCategories = useMemo(() => {
    if (!categories) return [];
    
    return categories.slice(0, visibleCategories).map(category => {
      const allProducts = getAllProductsByCategory(category.id);
      
      // FIX: Safely get subcategories count
      const subcategoriesCount = category.subcategories?.length || 0;
      
      return { 
        ...category, 
        allProducts,
        subcategoriesCount 
      };
    }).filter(cat => cat.allProducts.length > 0);
  }, [categories, getAllProductsByCategory, visibleCategories]);

  if (loading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">⚠️ {error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <p className="text-gray-500">No categories available</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {processedCategories.map((category, index) => (
          <div 
            key={category.id}
            data-category
            data-category-id={index}
            className="bg-white rounded-xl shadow-sm p-4 sm:p-6 mb-6 hover:shadow-md transition-shadow"
          >
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b">
              <div className="flex items-start sm:items-center gap-4">
                <img 
                  src={category.image || 'https://via.placeholder.com/64x64?text=No+Image'} 
                  alt={category.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-4 border-gray-50 shadow-md"
                  loading="lazy"
                  width={64}
                  height={64}
                />
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{category.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{category.description || ''}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {category.subcategoriesCount} subcategories • {category.allProducts.length} products
                  </p>
                </div>
              </div>
              <button className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors self-start sm:self-center">
                View All
              </button>
            </div>

            {/* Products Horizontal Scroll */}
            <CategoryProductsScroller products={category.allProducts.slice(0, 8)} />
          </div>
        ))}
      </div>
    </div>
  );
};

// Optimized Product Scroller Component
const CategoryProductsScroller = ({ products }) => {
  const scrollerRef = useRef();
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction) => {
    if (!scrollerRef.current) return;
    const scrollAmount = 300;
    const newScrollLeft = scrollerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
    scrollerRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  if (!products?.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        No products available in this category
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Products Container with Virtualization */}
      <div 
        ref={scrollerRef}
        className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
        onScroll={checkScroll}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div key={product.id} className="flex-shrink-0 w-40 sm:w-48 lg:w-56">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Scroll Buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Scroll left"
        >
          ←
        </button>
      )}
      
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Scroll right"
        >
          →
        </button>
      )}
    </div>
  );
};

export default CategorySection;