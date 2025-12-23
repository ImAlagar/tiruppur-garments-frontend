import { motion } from "framer-motion";
import { FiSearch, FiHeart, FiShoppingCart, FiSun, FiMoon } from "react-icons/fi";

const SideNavQuickActions = ({
  theme,
  toggleTheme,
  setSearchOpen,
  setMenuOpen,
  handleWishlistClick,
  handleCartClick,
}) => {
  const actionButtons = [
    {
      id: 'theme',
      icon: theme === 'dark' ? FiSun : FiMoon,
      onClick: toggleTheme,
      iconColor: theme === 'dark' ? 'text-yellow-300' : 'text-gray-700',
    },
    {
      id: 'search',
      icon: FiSearch,
      onClick: () => {
        setSearchOpen(true);
        setMenuOpen(false);
      },
    },
    {
      id: 'wishlist',
      icon: FiHeart,
      onClick: () => {
        handleWishlistClick();
        setMenuOpen(false);
      },
      badge: 3,
      badgeColor: 'bg-red-500',
    },

  ];

  return (
    <div className="flex-shrink-0 p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
      <div className="grid grid-cols-3 gap-16">
        {actionButtons.map((button) => (
          <motion.button
            key={button.id}
            whileTap={{ scale: 0.95 }}
            onClick={button.onClick}
            className={`relative flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl ${
              theme === 'dark'
                ? 'bg-gray-800 hover:bg-gray-700'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {button.badge && (
              <span className={`absolute top-1 right-1 w-4 h-4 text-white text-[10px] rounded-full flex items-center justify-center ${button.badgeColor}`}>
                {button.badge}
              </span>
            )}
            <button.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${button.iconColor || ''}`} />
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default SideNavQuickActions;