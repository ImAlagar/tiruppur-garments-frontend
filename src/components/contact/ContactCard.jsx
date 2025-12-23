import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import { cardHoverVariants } from "./ContactAnimations";
import { contactInfo } from "./ContactConstants";

const ContactCard = ({ card, theme }) => {
  const {
    id,
    title,
    icon,
    color,
    content,
    action,
    buttonText,
    footer,
    status
  } = card;

  const isDark = theme === "dark";

  // Get icon component
  const IconComponent = {
    map: FaMapMarkerAlt,
    phone: FaPhoneAlt,
    email: FaEnvelope,
    whatsapp: FaWhatsapp,
  }[icon];

  // Color mapping
  const colorClasses = {
    purple: { bg: "purple-500", light: "purple-500/10" },
    yellow: { bg: "yellow-500", light: "yellow-500/10" },
    green: { bg: "green-500", light: "green-500/10" },
    "green-600": { bg: "green-600", light: "green-600/10" },
  }[color];

  // Handle card click action
  const handleAction = () => {
    switch (action) {
      case "map":
        window.open(contactInfo.mapUrl, "_blank");
        break;
      case "email":
        window.location.href = `mailto:${contactInfo.email}`;
        break;
      case "phone":
        window.location.href = `tel:${contactInfo.phone.replace(/\s/g, '')}`;
        break;
      case "whatsapp":
        const message = "Hello Tiruppur Garments! I would like to get in touch with you.";
        const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
        break;
      default:
        break;
    }
  };

  return (
    <motion.div
      variants={cardHoverVariants}
      initial="initial"
      whileHover="hover"
      className={`p-8 rounded-2xl border-2 flex flex-col items-center text-center transition-all duration-300 ${
        isDark 
          ? "bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:bg-gray-700/80" 
          : "bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white"
      } cursor-pointer group relative overflow-hidden`}
      onClick={handleAction}
    >
      {/* Animated Background */}
      <div className={`absolute inset-0 bg-gradient-to-br from-${colorClasses.bg}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      
      <div className="relative mb-4">
        <div className={`absolute inset-0 bg-${colorClasses.bg} rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
        <IconComponent className={`text-${colorClasses.bg} text-3xl relative z-10 group-hover:scale-110 transition-transform duration-300`} />
      </div>
      
      <h3 className="font-semibold text-xl mb-3 text-gray-800 dark:text-white">
        {title}
      </h3>
      
      <p className={`text-gray-500 ${icon === 'email' ? 'text-sm lg:text-[14px]' : ''} dark:text-gray-300 hover:text-${colorClasses.bg} transition-colors break-all`}>
        {content}
      </p>
      
      {buttonText && (
        <span className="mt-2 text-xs text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {buttonText}
        </span>
      )}
      
      {footer && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {footer}
          </p>
        </div>
      )}
      
      {status && (
        <div className="mt-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {status}
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default ContactCard;