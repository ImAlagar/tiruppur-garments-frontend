import { motion, AnimatePresence } from "framer-motion";
import { 
  FiUser, 
  FiShoppingBag, 
  FiHeart, 
  FiPlus,
  FiLogOut 
} from "react-icons/fi";
import { useState } from "react";

const SideNavAuthSection = ({
  theme,
  isLoggedIn,
  navigate,
  setMenuOpen,
  handleOrdersClick,
  handleWishlistClick,
}) => {
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);

  const handleNavClick = (path) => {
    navigate(path);
    setMenuOpen(false);
  };

  const authOptions = {
    login: [
      {
        id: 'user-login',
        icon: FiUser,
        title: 'User Login',
        subtitle: 'For regular customers',
        onClick: () => handleNavClick('/login'),
        iconBg: theme === 'dark' ? 'bg-purple-900' : 'bg-purple-100',
        iconColor: theme === 'dark' ? 'text-purple-300' : 'text-purple-600',
      },
      {
        id: 'wholesaler-login',
        icon: FiShoppingBag,
        title: 'Wholesaler Login',
        subtitle: 'For business accounts',
        onClick: () => handleNavClick('/wholesaler/login'),
        iconBg: theme === 'dark' ? 'bg-blue-900' : 'bg-blue-100',
        iconColor: theme === 'dark' ? 'text-blue-300' : 'text-blue-600',
      },
    ],
    register: [
      {
        id: 'user-register',
        icon: FiPlus,
        title: 'User Register',
        subtitle: 'Create customer account',
        onClick: () => handleNavClick('/register'),
        iconBg: theme === 'dark' ? 'bg-green-900' : 'bg-green-100',
        iconColor: theme === 'dark' ? 'text-green-300' : 'text-green-600',
      },
      {
        id: 'wholesaler-register',
        icon: FiPlus,
        title: 'Wholesaler Register',
        subtitle: 'Create business account',
        onClick: () => handleNavClick('/wholesaler/register'),
        iconBg: theme === 'dark' ? 'bg-orange-900' : 'bg-orange-100',
        iconColor: theme === 'dark' ? 'text-orange-300' : 'text-orange-600',
      },
    ],
  };

  if (isLoggedIn) {
    return (
      <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="space-y-1">
          <button
            onClick={() => {
              handleWishlistClick();
              setMenuOpen(false);
            }}
            className={`flex items-center justify-between w-full p-3 rounded-xl text-sm ${
              theme === "dark"
                ? "text-gray-200 hover:bg-gray-800/50"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center">
              <FiHeart className="w-4 h-4 mr-3 text-purple-500" />
              My Wishlist
            </div>
          </button>

          <button
            onClick={() => {
              handleOrdersClick();
              setMenuOpen(false);
            }}
            className={`flex items-center w-full p-3 rounded-xl text-sm ${
              theme === "dark"
                ? "text-gray-200 hover:bg-gray-800/50"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <FiShoppingBag className="w-4 h-4 mr-3 text-purple-500" />
            My Orders
          </button>

          <button
            onClick={() => {
              // Implement logout logic
              setMenuOpen(false);
            }}
            className={`flex items-center w-full p-3 rounded-xl text-sm ${
              theme === "dark"
                ? "text-red-400 hover:bg-red-900/30"
                : "text-red-600 hover:bg-red-50"
            }`}
          >
            <FiLogOut className="w-4 h-4 mr-3" />
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700">
      {/* Auth Dropdown Toggle */}
      <button
        onClick={() => setAuthDropdownOpen(!authDropdownOpen)}
        className={`flex items-center justify-between w-full p-3 rounded-xl text-sm mb-1 ${
          theme === "dark"
            ? "text-gray-200 hover:bg-gray-800/50"
            : "text-gray-700 hover:bg-gray-100"
        }`}
      >
        <div className="flex items-center">
          <FiUser className="w-4 h-4 mr-3 text-purple-500" />
          Login to Account
        </div>
        <div className={`transition-transform ${authDropdownOpen ? 'rotate-180' : ''}`}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Auth Dropdown Content */}
      <AnimatePresence>
        {authDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="ml-4 space-y-2 border-l-2 border-purple-500/20"
          >
            {/* Login Options */}
            <div className="pt-2">
              <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Login Options
              </div>
              
              {authOptions.login.map((option) => (
                <button
                  key={option.id}
                  onClick={option.onClick}
                  className={`flex items-center w-full px-3 py-2.5 rounded-lg text-xs ${
                    theme === "dark"
                      ? "text-gray-400 hover:text-purple-300 hover:bg-gray-800/50"
                      : "text-gray-600 hover:text-purple-600 hover:bg-gray-50"
                  }`}
                >
                  <div className={`flex items-center justify-center w-7 h-7 rounded-full mr-3 ${option.iconBg}`}>
                    <option.icon className={`w-3.5 h-3.5 ${option.iconColor}`} />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">{option.title}</div>
                    <div className={`text-[10px] ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                      {option.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Register Options */}
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Create Account
              </div>
              
              {authOptions.register.map((option) => (
                <button
                  key={option.id}
                  onClick={option.onClick}
                  className={`flex items-center w-full px-3 py-2.5 rounded-lg text-xs ${
                    theme === "dark"
                      ? "text-gray-400 hover:text-purple-300 hover:bg-gray-800/50"
                      : "text-gray-600 hover:text-purple-600 hover:bg-gray-50"
                  }`}
                >
                  <div className={`flex items-center justify-center w-7 h-7 rounded-full mr-3 ${option.iconBg}`}>
                    <option.icon className={`w-3.5 h-3.5 ${option.iconColor}`} />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">{option.title}</div>
                    <div className={`text-[10px] ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                      {option.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SideNavAuthSection;