import React from "react";
import { motion } from "framer-motion";
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { itemVariants } from "./ContactAnimations";

const ContactForm = ({ 
  theme, 
  formData, 
  handleInputChange, 
  handleSubmit, 
  isLoading, 
  isSuccess,
  error, // Now receives fieldErrors object
  inputBg 
}) => {
  const isDark = theme === "dark";
  
  return (
    <motion.form
      onSubmit={handleSubmit}
      className={`p-8 md:p-10 rounded-3xl border-2 shadow-2xl w-full ${
        isDark 
          ? "bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:bg-gray-700/80" 
          : "bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white"
      } backdrop-blur-sm`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      noValidate // Disable browser validation for custom validation
    >
      {/* Success Message */}
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3"
        >
          <FaCheckCircle className="text-green-500 text-xl" />
          <div>
            <span className="text-green-500 font-medium block">
              Message sent successfully!
            </span>
            <span className="text-green-500/80 text-sm">
              We'll get back to you within 24 hours.
            </span>
          </div>
        </motion.div>
      )}

      {/* Form Header */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
          Send us a Message
        </h3>
        <p className="text-gray-500 dark:text-gray-300 text-sm">
          Fill out the form below and we'll respond promptly
        </p>
      </div>

      <div className="grid md:grid-cols-2 text-left gap-6 mb-8">
        {/* Name Field */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-300">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your Name"
            required
            className={`w-full p-4 rounded-xl border-2 focus:outline-none transition-all duration-300 ${inputBg} ${
              error?.name 
                ? "border-red-500 focus:border-red-500" 
                : "border-gray-300 dark:border-gray-600 focus:border-purple-500"
            }`}
          />
          {error?.name && (
            <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
              <FaExclamationCircle className="text-xs" />
              <span>{error.name}</span>
            </div>
          )}
        </motion.div>

        {/* Phone Field */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-300">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Your Phone (e.g., 1234567890)"
            required
            className={`w-full p-4 rounded-xl border-2 focus:outline-none transition-all duration-300 ${inputBg} ${
              error?.phone 
                ? "border-red-500 focus:border-red-500" 
                : "border-gray-300 dark:border-gray-600 focus:border-purple-500"
            }`}
          />
          {error?.phone && (
            <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
              <FaExclamationCircle className="text-xs" />
              <span>{error.phone}</span>
            </div>
          )}
        </motion.div>

        {/* Email Field */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-300">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Your Email"
            required
            className={`w-full p-4 rounded-xl border-2 focus:outline-none transition-all duration-300 ${inputBg} ${
              error?.email 
                ? "border-red-500 focus:border-red-500" 
                : "border-gray-300 dark:border-gray-600 focus:border-purple-500"
            }`}
          />
          {error?.email && (
            <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
              <FaExclamationCircle className="text-xs" />
              <span>{error.email}</span>
            </div>
          )}
        </motion.div>

        {/* Subject Field */}
        <motion.div variants={itemVariants} className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-300">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="Subject of your message"
            className={`w-full p-4 rounded-xl border-2 focus:outline-none focus:border-purple-500 transition-all duration-300 ${inputBg} border-gray-300 dark:border-gray-600`}
          />
        </motion.div>
      </div>

      {/* Message Field */}
      <motion.div variants={itemVariants} className="mb-8 space-y-2">
        <label className="block text-sm font-medium text-gray-500 dark:text-gray-300">
          Your Message *
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          rows="5"
          placeholder="Tell us about your inquiry, project, or how we can help you..."
          required
          className={`w-full p-4 rounded-xl border-2 focus:outline-none transition-all duration-300 resize-none ${inputBg} ${
            error?.message 
              ? "border-red-500 focus:border-red-500" 
              : "border-gray-300 dark:border-gray-600 focus:border-purple-500"
          }`}
        ></textarea>
        {error?.message && (
          <div className="flex items-center gap-2 text-red-500 text-sm mt-1">
            <FaExclamationCircle className="text-xs" />
            <span>{error.message}</span>
          </div>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isLoading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 py-4 rounded-xl hover:opacity-90 transition-all duration-300 font-semibold text-white text-lg shadow-lg ${
          isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <FaPaperPlane className="text-lg" />
        )}
        {isLoading ? "Sending..." : "Send Message"}
      </motion.button>

      {/* Privacy Note */}
      <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-4">
        Your information is secure and will never be shared with third parties.
      </p>
    </motion.form>
  );
};

export default ContactForm;