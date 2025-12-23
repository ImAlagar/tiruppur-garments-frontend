// src/components/categories/ProductCard.jsx
import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const { imageUrl, discountPercentage, colors } = useMemo(() => {
    // Get image
    let imageUrl = 'https://via.placeholder.com/300x400?text=No+Image';
    if (product.variants?.[0]?.variantImages?.[0]?.imageUrl) {
      imageUrl = product.variants[0].variantImages[0].imageUrl;
    }

    // Calculate discount
    let discountPercentage = 0;
    if (product.normalPrice && product.offerPrice) {
      discountPercentage = Math.round(((product.normalPrice - product.offerPrice) / product.normalPrice) * 100);
    }

    // Get colors
    const colors = product.variants 
      ? [...new Set(product.variants.map(v => v.color))].slice(0, 3)
      : [];

    return { imageUrl, discountPercentage, colors };
  }, [product]);

  return (
    <div className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 aspect-[3/4]">
          {/* Loading Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gray-200"></div>
          )}
          
          <img
            src={imageUrl}
            alt={product.name}
            loading="lazy"
            width={300}
            height={400}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {discountPercentage > 0 && (
              <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                {discountPercentage}% OFF
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded">
                Best Seller
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                New
              </span>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-3 sm:p-4">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base line-clamp-2 h-10">
            {product.name}
          </h3>
          
          <div className="mt-2 flex items-center gap-2">
            {product.offerPrice ? (
              <>
                <span className="text-lg font-bold text-gray-900">
                  ₹{product.offerPrice}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.normalPrice}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                ₹{product.normalPrice}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          {colors.length > 0 && (
            <div className="mt-2 flex items-center gap-1">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded-full border border-gray-300"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
              {colors.length > 3 && (
                <span className="text-xs text-gray-500 ml-1">
                  +{colors.length - 3}
                </span>
              )}
            </div>
          )}

          {product.isCustomizable && (
            <span className="inline-block mt-2 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
              Customizable
            </span>
          )}
        </div>
      </Link>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    normalPrice: PropTypes.number.isRequired,
    offerPrice: PropTypes.number,
    isBestSeller: PropTypes.bool,
    isNewArrival: PropTypes.bool,
    isCustomizable: PropTypes.bool,
    variants: PropTypes.array,
  }).isRequired,
};

export default ProductCard;