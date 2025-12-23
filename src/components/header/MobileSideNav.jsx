import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import SideNavHeader from "./SideNavHeader";
import SideNavQuickActions from "./SideNavQuickActions";
import SideNavCategories from "./SideNavCategories";
import SideNavAuthSection from "./SideNavAuthSection";
import SideNavFooter from "./SideNavFooter";

const MobileSideNav = ({
  menuOpen,
  setMenuOpen,
  categories = [],
  subcategories = [],
  theme,
  toggleTheme,
  isLoggedIn,
  handleCategoryClick,
  handleSubcategoryClick,
  handleOrdersClick,
  handleLoginClick,
  setSearchOpen,
  handleCartClick,
  handleWishlistClick,
}) => {
  const navigate = useNavigate();
  
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setMenuOpen(false);
    }
  };

  // Navigation items for main menu
  const navItems = [
    { icon: "FiHome", label: "Home", path: "/" },
    { icon: "FiShoppingBag", label: "Shop", path: "/collections" },
  ];

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={handleBackdropClick}
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className={`fixed top-0 right-0 h-full w-[280px] sm:w-[300px] z-50 shadow-2xl flex flex-col ${
              theme === 'dark' 
                ? 'bg-dark-bg text-white' 
                : 'bg-white text-gray-900'
            }`}
          >
            {/* Header */}
            <SideNavHeader 
              theme={theme} 
              setMenuOpen={setMenuOpen} 
            />

            {/* Quick Action Buttons */}


            {/* Main Content Area with Scroll */}
            <div className="flex-1 overflow-y-auto">
              {/* Categories Section */}
              <SideNavCategories
                categories={categories}
                subcategories={subcategories}
                theme={theme}
                handleCategoryClick={handleCategoryClick}
                handleSubcategoryClick={handleSubcategoryClick}
                navigate={navigate}
              />

            <SideNavQuickActions
              theme={theme}
              toggleTheme={toggleTheme}
              setSearchOpen={setSearchOpen}
              setMenuOpen={setMenuOpen}
              handleWishlistClick={handleWishlistClick}
              handleCartClick={handleCartClick}
            />
              {/* User/Auth Section */}
              <SideNavAuthSection
                theme={theme}
                isLoggedIn={isLoggedIn}
                navigate={navigate}
                setMenuOpen={setMenuOpen}
                handleOrdersClick={handleOrdersClick}
                handleWishlistClick={handleWishlistClick}
              />
            </div>

            {/* Footer */}
            <SideNavFooter theme={theme} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSideNav;