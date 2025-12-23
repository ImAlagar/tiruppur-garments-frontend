import {
  Home,
  ShoppingBag,
  User,
  Phone,
  HelpCircle,
} from "lucide-react";

export const QUICK_LINKS = [
  { label: "Home", path: "/", icon: Home },
  { label: "Shop", path: "/shop", icon: ShoppingBag },
  { label: "About Us", path: "/about-us", icon: User },
  { label: "Contact", path: "/contact", icon: Phone },
  { label: "Help Center", path: "/help", icon: HelpCircle },
];

export const POLICY_LINKS = [
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
  { label: "Shipping Policy", path: "/shipping" },
  { label: "Cancellation & Refund", path: "/cancellation" },
];

export const CATEGORY_ORDER = [
  "Men",
  "Women",
  "Kids",
  "Unisex",
  "Customised Design",
  "Exclusive Pre Order",
];
