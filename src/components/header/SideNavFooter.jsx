import { motion } from "framer-motion";
import { FiInstagram, FiFacebook } from "react-icons/fi";

const SideNavFooter = ({ theme }) => {
  const socialIcons = [
    { 
      icon: FiInstagram, 
      href: "https://www.instagram.com/tiruppur_garments_/?hl=en" 
    },
    { 
      icon: FiFacebook, 
      href: "https://www.facebook.com/tiruppurgarmentstg" 
    },
  ];

  return (
    <div className="flex-shrink-0">
      {/* Social Icons */}
      <div className="flex justify-center gap-4 p-4 border-t border-gray-200 dark:border-gray-800">
        {socialIcons.map((social, index) => (
          <motion.a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-1.5 rounded-lg transition-all duration-200 ${
              theme === "dark"
                ? "text-gray-400 hover:text-purple-400 hover:bg-gray-800"
                : "text-gray-500 hover:text-purple-600 hover:bg-gray-100"
            }`}
            whileHover={{ scale: 1.1, y: -1 }}
            whileTap={{ scale: 0.95 }}
          >
            <social.icon className="w-4 h-4" />
          </motion.a>
        ))}
      </div>

      {/* Copyright */}
      <div className={`px-4 py-3 border-t ${
        theme === 'dark' ? 'border-gray-800' : 'border-gray-100'
      }`}>
        <p className={`text-center text-[11px] ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>
          © {new Date().getFullYear()} Tiruppur Garments. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default SideNavFooter;