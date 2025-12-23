import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSelector } from 'react-redux';
import { FaMapMarkerAlt } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { createContact } from "../../api/contact.api";

import { 
  containerVariants, 
  headerAnimation, 
  mapAnimation 
} from "../../components/contact/ContactAnimations";
import { 
  getThemeStyles, 
  contactCards,
  contactInfo 
} from "../../components/contact/ContactConstants";
import ContactCard from "../../components/contact/ContactCard";
import ContactForm from "../../components/contact/ContactForm";

export default function Contact() {
  const { theme } = useTheme();
  const user = useSelector(state => state.auth.user);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  // Get theme styles
  const themeStyles = getThemeStyles(theme);

  // Validation function
  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s()]{10,15}$/;

    // Name validation
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      errors.phone = "Please enter a valid phone number (10-15 digits)";
    }

    // Message validation
    if (!formData.message.trim()) {
      errors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters";
    }

    return errors;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Clear field-specific error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setError(null);
    setFieldErrors({});
    
    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Format phone number (remove spaces, dashes, parentheses)
      const formattedPhone = formData.phone.replace(/[\s\-()]/g, '');
      
      // Prepare submission data based on backend requirements
      // Common backend expectations:
      const submissionData = {
        name: formData.name.trim(),
        phone: formattedPhone,
        email: formData.email.trim().toLowerCase(),
        subject: formData.subject.trim() || "General Inquiry", // Default subject if empty
        message: formData.message.trim(),
        // Some backends might expect these field names:
        // full_name: formData.name.trim(),
        // phone_number: formattedPhone,
        // email_address: formData.email.trim().toLowerCase(),
        // user_id: user?.id || null,
        // created_by: user?.id || null,
        // ip_address: null, // If your backend tracks this
        // source: "website_contact_form"
      };
      
      console.log("Submitting data:", submissionData);
      
      // API call
      await createContact(submissionData);
      
      // Reset form on success
      setFormData({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });
      
      // Show success message
      setIsSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
      
    } catch (err) {
      console.error("Failed to submit contact form:", err);
      
      // Check for backend validation errors
      if (err.response?.status === 400) {
        const backendErrors = err.response?.data?.errors || err.response?.data;
        
        if (backendErrors) {
          // Format backend errors for display
          if (typeof backendErrors === 'object') {
            // Backend returns structured errors
            const formattedErrors = {};
            Object.keys(backendErrors).forEach(key => {
              // Map backend field names to frontend field names if needed
              const frontendKey = key === 'phone_number' ? 'phone' : 
                                 key === 'full_name' ? 'name' : 
                                 key === 'email_address' ? 'email' : key;
              formattedErrors[frontendKey] = Array.isArray(backendErrors[key]) 
                ? backendErrors[key].join(', ') 
                : backendErrors[key];
            });
            
            if (Object.keys(formattedErrors).length > 0) {
              setFieldErrors(formattedErrors);
              return;
            }
          } else if (typeof backendErrors === 'string') {
            // Backend returns a simple error message
            setError(backendErrors);
            return;
          }
        }
      }
      
      // Generic error message
      setError(err.response?.data?.message || 
               err.response?.data?.error || 
               "Failed to send message. Please try again later.");
              
    } finally {
      setIsLoading(false);
    }
  };

  // Pre-fill form with user data if logged in
  useEffect(() => {
    if (user && !formData.name && !formData.email) {
      setFormData(prev => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      }));
    }
  }, [user]);

  return (
    <section
      className={`relative min-h-screen py-16 px-6 md:px-16 transition-all duration-500 ${themeStyles.bg}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full ${
          theme === "dark" ? "bg-purple-900/20" : "bg-purple-200/40"
        } blur-3xl`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full ${
          theme === "dark" ? "bg-pink-900/20" : "bg-pink-200/40"
        } blur-3xl`}></div>
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl tracking-tight font-italiana mb-6"
            viewport={{ once: true }}
          >
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
              Touch
            </span>
          </motion.h2>
          <motion.p
            className="max-w-2xl mx-auto text-lg md:text-xl font-instrument text-gray-500 dark:text-gray-300 leading-relaxed"
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Have questions, bulk order inquiries, or collaboration ideas?  
            We're here to help. Reach out to us anytime — we'd love to hear from you!
          </motion.p>
        </motion.div>

        {/* Display general error message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl"
          >
            <p className="text-red-500 text-center font-medium">{error}</p>
            <p className="text-red-500/80 text-sm text-center mt-1">
              Please check your information and try again
            </p>
          </motion.div>
        )}

        {/* Contact Content */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <motion.div
            className="grid grid-cols-1 xl:grid-cols-2 gap-8 w-full max-w-6xl"
            variants={containerVariants}
          >
            {/* Left Column - Contact Info */}
            <div className="flex flex-col gap-8">
              {/* Top Row - Address & Email */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {contactCards.slice(0, 2).map(card => (
                  <ContactCard
                    key={card.id} 
                    card={card} 
                    theme={theme} 
                  />
                ))}
              </div>

              {/* Bottom Row - Phone & WhatsApp */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {contactCards.slice(2, 4).map(card => (
                  <ContactCard 
                    key={card.id} 
                    card={card} 
                    theme={theme} 
                  />
                ))}
              </div>

              {/* Additional Info Card - Only show on larger screens */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className={`hidden xl:block p-6 rounded-2xl border-2 ${
                  theme === "dark" 
                    ? "bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:bg-gray-700/80" 
                    : "bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white"
                }`}
              >
                <div className="text-center">
                  <h4 className="font-semibold text-lg mb-3 text-gray-800 dark:text-white">
                    Why Choose Us?
                  </h4>
                  <div className="grid grid-cols-3 gap-4 text-xs">
                    {[
                      { icon: "✓", color: "purple", text: "Quality Guarantee" },
                      { icon: "⚡", color: "green", text: "Fast Delivery" },
                      { icon: "24/7", color: "blue", text: "Support" },
                    ].map((item, index) => (
                      <div key={index} className="text-center">
                        <div className={`w-8 h-8 bg-${item.color}-500/10 rounded-full flex items-center justify-center mx-auto mb-2`}>
                          <span className={`text-${item.color}-500 font-bold`}>
                            {item.icon}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Contact Form */}
            <ContactForm
              theme={theme}
              formData={formData}
              handleInputChange={handleInputChange}
              handleSubmit={handleSubmit}
              isLoading={isLoading}
              isSuccess={isSuccess}
              error={fieldErrors}
              inputBg={themeStyles.inputBg}
            />
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          className="mt-20 rounded-3xl overflow-hidden shadow-2xl"
          {...mapAnimation}
          viewport={{ once: true }}
        >
          <div className={`h-96 w-full ${theme === "dark" ? "bg-gray-800" : "bg-gray-200"} relative`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <FaMapMarkerAlt className={`text-4xl mx-auto mb-4 ${
                  theme === "dark" ? "text-gray-600" : "text-gray-400"
                }`} />
                <p className={`text-lg ${
                  theme === "dark" ? "text-gray-400" : "text-gray-500"
                }`}>
                  Map Integration Available
                </p>
                <button
                  onClick={() => window.open(contactInfo.mapUrl, "_blank")}
                  className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Open in Google Maps
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}