import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useSearch } from "../../hooks/useSearch";
import { useHeaderState } from "../../hooks/useHeaderState";
import { useCategories } from "../../hooks/useCategories";
import { useScrollEffects } from "../../hooks/useScrollEffects";
import PromotionalTopbar from "../common/PromotionalTopbar";
import DesktopNavigation from "./DesktopNavigation";
import MobileSideNav from "./MobileSideNav";
import SearchOverlay from "./SearchOverlay";
import RightActions from "./RightActions";
import Logo from "./Logo";


const Header = () => {
  const navigate = useNavigate();
  const { theme , toggleTheme} = useTheme();
  const { scrolled, topbarVisible } = useScrollEffects();
  const { categories, subcategories, loading } = useCategories();
  const { menuOpen, setMenuOpen, toggleDropdown, dropdownOpen, setDropdownOpen } = useHeaderState();
  
  const searchProps = useSearch();

  // Navigation handlers
  const handleOrdersClick = () => {
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate("/user/orders");
  };

  const handleLoginClick = () => {
    setMenuOpen(false);
    navigate("/login");
  };

  const handleCartClick = () => {
    // Implement cart logic
    console.log("Cart clicked");
    navigate("/cart");
  };

  const handleWishlistClick = () => {
    navigate("/wishlist");
  };

  const handleCategoryClick = (categoryName) => {
    console.log("View All clicked for category:", categoryName);
    navigate(`/collections/${categoryName.toLowerCase()}`);
    setMenuOpen(false);
  };

  const handleSubcategoryClick = (categoryName, subcategoryName) => {
    console.log("Subcategory clicked:", categoryName, subcategoryName);
    navigate(`/collections/${categoryName.toLowerCase()}/${subcategoryName.toLowerCase()}`);
    setMenuOpen(false);
  };

  if (loading) {
    return (
      <header className="h-20 bg-white dark:bg-dark-bg shadow-md flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600 dark:text-gray-300 font-instrument font-medium">
            Loading...
          </span>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* Promotional Topbar */}
      <PromotionalTopbar theme={theme} topbarVisible={topbarVisible} />

      {/* Main Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/95 dark:bg-dark-bg/95 backdrop-blur-md shadow-xl" 
            : "bg-white dark:bg-dark-bg shadow-md"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Logo theme={theme} />
            
            {/* Desktop Navigation */}
            <DesktopNavigation
              categories={categories}
              subcategories={subcategories}
              theme={theme}
            />
            
            {/* Right Actions (Search, Cart, User) */}
            <RightActions
              theme={theme}
              dropdownOpen={dropdownOpen}
              toggleDropdown={() => setDropdownOpen(!dropdownOpen)}
              setSearchOpen={searchProps.setSearchOpen}
              handleCartClick={handleCartClick}
              handleWishlistClick={handleWishlistClick}
              handleOrdersClick={handleOrdersClick}
              handleLoginClick={handleLoginClick}
              menuOpen={menuOpen}
              setMenuOpen={setMenuOpen}
            />
          </div>
        </div>
      </motion.header>

      {/* Search Overlay */}
      <SearchOverlay {...searchProps} />

      {/* Mobile Side Navigation */}
      <MobileSideNav
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        categories={categories}
        subcategories={subcategories}
        theme={theme}
        toggleTheme={toggleTheme}
        dropdownOpen={dropdownOpen}
        toggleDropdown={toggleDropdown}
        handleCategoryClick={handleCategoryClick}
        handleSubcategoryClick={handleSubcategoryClick}
        handleOrdersClick={handleOrdersClick}
        handleLoginClick={handleLoginClick}
        setSearchOpen={searchProps.setSearchOpen}
        handleCartClick={handleCartClick}
        handleWishlistClick={handleWishlistClick}
      />
    </>
  );
};

export default Header;