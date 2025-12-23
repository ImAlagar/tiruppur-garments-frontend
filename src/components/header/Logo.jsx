import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
// Import both logo versions
import logoDark from "../../assets/logo-light.png";
import logoLight from "../../assets/logo-dark.png";

const Logo = ({ theme }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center cursor-pointer"
      onClick={() => navigate("/")}
    >
      {/* Option 1: Conditional Logo Image */}
      <div className="flex items-center">
        <img
          src={theme === 'dark' ? logoDark : logoLight}
          alt="Tiruppur Garments"
          className="h-20 w-auto" // Adjust size as needed
        />
      </div>
    </motion.div>
  );
};

export default Logo;