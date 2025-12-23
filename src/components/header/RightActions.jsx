import { motion } from "framer-motion";
import { FiSearch, FiShoppingCart, FiHeart, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../common/ThemeToggle";
import UserDropdown from "../layout/UserDropdown";

const RightActions = ({
  theme,
  dropdownOpen,
  toggleDropdown,
  setSearchOpen,
  handleCartClick,
  handleWishlistClick,
  handleOrdersClick,
  handleLoginClick,
  menuOpen,
  setMenuOpen,
}) => {
  return (
    <div className="flex items-center space-x-4">
      {/* Desktop Actions */}
      <div className="hidden lg:flex items-center space-x-3">
        <ThemeToggle />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSearchOpen(true)}
          className={`p-3 rounded-xl transition-all duration-300 ${
            theme === 'dark'
              ? 'hover:bg-gray-800 text-gray-300 hover:text-purple-300'
              : 'hover:bg-gray-100 text-gray-600 hover:text-purple-600'
          }`}
        >
          <FiSearch className="w-5 h-5" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWishlistClick}
          className={`p-3 rounded-xl transition-all duration-300 relative ${
            theme === 'dark'
              ? 'hover:bg-gray-800 text-gray-300 hover:text-purple-300'
              : 'hover:bg-gray-100 text-gray-600 hover:text-purple-600'
          }`}
        >
          <FiHeart className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            3
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCartClick}
          className={`p-3 rounded-xl transition-all duration-300 relative ${
            theme === 'dark'
              ? 'hover:bg-gray-800 text-gray-300 hover:text-purple-300'
              : 'hover:bg-gray-100 text-gray-600 hover:text-purple-600'
          }`}
        >
          <FiShoppingCart className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
            5
          </span>
        </motion.button>

        <UserDropdown
          theme={theme}
          dropdownOpen={dropdownOpen}
          toggleDropdown={toggleDropdown}
          handleOrdersClick={handleOrdersClick}
          handleLoginClick={handleLoginClick}
        />
      </div>

      {/* Mobile Actions */}
      <div className="flex lg:hidden items-center space-x-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setSearchOpen(true)}
          className={`p-3 rounded-xl ${
            theme === 'dark'
              ? 'text-gray-300 hover:bg-gray-800'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FiSearch className="w-5 h-5" />
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleCartClick}
          className={`p-3 rounded-xl relative ${
            theme === 'dark'
              ? 'text-gray-300 hover:bg-gray-800'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FiShoppingCart className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
            5
          </span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className={`p-3 rounded-xl ${
            theme === 'dark'
              ? 'bg-gray-800 text-white hover:bg-gray-700'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
        >
          {menuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </motion.button>
      </div>
    </div>
  );
};

export default RightActions;