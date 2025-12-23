import { FiX } from "react-icons/fi";
import logoDark from "../../assets/logo-light.png";
import logoLight from "../../assets/logo-dark.png";

const SideNavHeader = ({ theme, setMenuOpen }) => {
  return (
    <div className="flex-shrink-0 p-4 sm:p-5 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        
        {/* Logo + Title */}
        <div className="flex items-center space-x-3">
          <img
            src={theme === "dark" ? logoDark : logoLight}
            alt="Tiruppur Garments"
            className="h-20 w-auto"
          />

        </div>

        {/* Close Button */}
        <button
          onClick={() => setMenuOpen(false)}
          className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
            theme === "dark"
              ? "hover:bg-gray-800"
              : "hover:bg-gray-100"
          }`}
        >
          <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};

export default SideNavHeader;
