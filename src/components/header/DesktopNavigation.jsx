import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const DesktopNavigation = ({ categories, subcategories, theme }) => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(null);

  const getSubcategories = (categoryId) => {
    return subcategories.filter(sub => sub.categoryId === categoryId);
  };

  const handleCategoryHover = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleSubcategoryClick = (categoryName, subcategoryName) => {
    navigate(`/collections/${categoryName.toLowerCase()}/${subcategoryName.toLowerCase()}`);
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/collections/${categoryName.toLowerCase()}`);
  };

  return (
    <nav className="hidden lg:flex items-center space-x-8">
      {categories.map(category => {
        const subcats = getSubcategories(category.id);
        const isActive = activeCategory === category.id;

        return (
          <div
            key={category.id}
            className="relative group"
            onMouseEnter={() => handleCategoryHover(category.id)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <button
              onClick={() => handleCategoryClick(category.name)}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-300 nav-link ${
                isActive 
                  ? 'text-accent dark:text-purple-300' 
                  : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              <span className="font-medium font-instrument">{category.name}</span>
              {subcats.length > 0 && (
                <FiChevronDown className={`transform transition-transform duration-300 ${
                  isActive ? 'rotate-180' : ''
                }`} />
              )}
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isActive && subcats.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="dropdown-panel z-50 p-4"
                >
                  <div className="grid grid-cols-2 gap-3 min-w-[320px]">
                    {/* View All Link */}
                    <div
                      onClick={() => handleCategoryClick(category.name)}
                      className="col-span-2 p-3 rounded-lg bg-primary/20 dark:bg-purple-900/20 hover:bg-primary/30 dark:hover:bg-purple-900/30 cursor-pointer transition-colors mb-2"
                    >
                      <span className="font-semibold text-accent dark:text-purple-300">
                        View All {category.name}
                      </span>
                    </div>
                    
                    {/* Subcategories */}
                    {subcats.map(sub => (
                      <div
                        key={sub.id}
                        onClick={() => handleSubcategoryClick(category.name, sub.name)}
                        className="p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors border border-gray-100 dark:border-gray-700"
                      >
                        <span className="font-medium text-gray-800 dark:text-gray-200">
                          {sub.name}
                        </span>
                      </div>
                    ))}
                    
                    {/* Featured Collections */}
                    <div className="col-span-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
                        Featured
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 cursor-pointer transition-colors">
                          <span className="text-sm font-medium text-green-700 dark:text-green-300">
                            New Arrivals
                          </span>
                        </div>
                        <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 cursor-pointer transition-colors">
                          <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
                            Best Sellers
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
};

export default DesktopNavigation;