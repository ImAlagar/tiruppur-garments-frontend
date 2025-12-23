import { motion, AnimatePresence } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { useState } from "react";

const SideNavCategories = ({
  categories,
  subcategories,
  theme,
  handleCategoryClick,
  handleSubcategoryClick,
  navigate,
}) => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const getSubcategories = (categoryId) => {
    return subcategories.filter(sub => sub.categoryId === categoryId);
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="p-3 sm:p-4">
      <h3 className="font-semibold text-gray-500 dark:text-gray-400 text-xs uppercase mb-2">
        Categories
      </h3>
      
      <div className="space-y-1">
        {categories.map(category => {
          const subs = getSubcategories(category.id);
          const isExpanded = expandedCategory === category.id;

          return (
            <div key={category.id} className="mb-1">
              <button
                onClick={() => subs.length > 0 ? toggleCategory(category.id) : handleCategoryClick(category.name)}
                className={`flex items-center justify-between w-full p-2.5 rounded-lg text-sm ${
                  theme === 'dark'
                    ? 'hover:bg-gray-800'
                    : 'hover:bg-gray-100'
                }`}
              >
                <span className="font-medium">{category.name}</span>
                {subs.length > 0 && (
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </motion.div>
                )}
              </button>

              <AnimatePresence>
                {isExpanded && subs.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-3 pl-2 border-l border-gray-300 dark:border-gray-700"
                  >
                    {/* View All */}
                    <button
                      onClick={() => handleCategoryClick(category.name)}
                      className="flex items-center justify-between w-full p-2 rounded-lg text-xs font-semibold text-accent dark:text-purple-300"
                    >
                      View All {category.name}
                      <FiChevronRight className="w-3 h-3" />
                    </button>

                    {/* Subcategories */}
                    {subs.map(sub => (
                      <button
                        key={sub.id}
                        onClick={() => handleSubcategoryClick(category.name, sub.name)}
                        className={`flex items-center justify-between w-full p-2 rounded-lg text-xs ${
                          theme === 'dark'
                            ? 'hover:bg-gray-800'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        <span>{sub.name}</span>
                        <FiChevronRight className="w-3 h-3 opacity-50" />
                      </button>
                    ))}

                    {/* Featured Collections */}
                    <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={() => navigate(`/collections/${category.name.toLowerCase()}?filter=new`)}
                          className="p-1.5 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30"
                        >
                          <span className="text-[10px] font-medium text-green-700 dark:text-green-300">
                            New Arrivals
                          </span>
                        </button>
                        <button
                          onClick={() => navigate(`/collections/${category.name.toLowerCase()}?filter=bestseller`)}
                          className="p-1.5 rounded-lg bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30"
                        >
                          <span className="text-[10px] font-medium text-orange-700 dark:text-orange-300">
                            Best Sellers
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SideNavCategories;