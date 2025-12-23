export const contactInfo = {
  address: "8/2514, Thiyagi Kumaran St, Pandian Nagar, Tiruppur, Tamilnadu - 641602",
  email: "retail@tiruppurgarments.in",
  phone: "+91 96774 11007",
  whatsapp: "+919677411007",
  businessHours: "Mon - Sun: 9AM - 8PM",
  mapUrl: "https://maps.google.com/?q=8/2514+Thiyagi+Kumaran+St,+Pandian+Nagar,+Tiruppur,+Tamilnadu+641602",
};

export const getThemeStyles = (theme) => ({
  bg: theme === "dark" 
    ? "bg-gradient-to-br from-gray-900 to-gray-800 text-white" 
    : "bg-gradient-to-br from-white to-gray-50 text-gray-900",
  
  card: theme === "dark" 
    ? "bg-gray-800/80 backdrop-blur-sm border-gray-700 hover:bg-gray-700/80" 
    : "bg-white/80 backdrop-blur-sm border-gray-200 hover:bg-white",
  
  inputBg: theme === "dark" 
    ? "bg-gray-900/50 border-gray-700" 
    : "bg-white/50 border-gray-300",
});

export const contactCards = [
  {
    id: 1,
    title: "Our Location",
    icon: "map",
    color: "purple",
    content: contactInfo.address,
    action: "map",
    buttonText: "View on Map",
  },
  {
    id: 2,
    title: "Email Us",
    icon: "email",
    color: "yellow",
    content: contactInfo.email,
    action: "email",
    buttonText: "Click to compose email",
  },
  {
    id: 3,
    title: "Call Us",
    icon: "phone",
    color: "green",
    content: contactInfo.phone,
    action: "phone",
    buttonText: "Click to call now",
    footer: contactInfo.businessHours,
  },
  {
    id: 4,
    title: "WhatsApp",
    icon: "whatsapp",
    color: "green-600",
    content: "Start Chat",
    action: "whatsapp",
    buttonText: "Quick response guaranteed",
    status: "Online Now",
  },
];