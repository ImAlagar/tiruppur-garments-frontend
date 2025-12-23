import { memo, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Crown,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import { getCategories, getSubcategories } from "../../api/category.api";
import { QUICK_LINKS, POLICY_LINKS } from "./footer.constants";
import { normalizeData, sortCategories } from "./footer.utils";
import { container, item } from "./footer.animations";

const Footer = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFooterData = async () => {
      try {
        const [catRes, subRes] = await Promise.all([
          getCategories(),
          getSubcategories(),
        ]);

        const activeCategories = normalizeData(catRes).filter(c => c.isActive);
        const activeSubcategories = normalizeData(subRes).filter(s => s.isActive);

        setCategories(sortCategories(activeCategories));
        setSubcategories(activeSubcategories);
      } catch (e) {
        console.error("Footer API Error", e);
      } finally {
        setLoading(false);
      }
    };

    loadFooterData();
  }, []);

  return (
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-gray-50  dark:bg-gray-900 text-gray-800 dark:text-gray-200"
    >
      {/* TOP */}
      <div className="px-6 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5">

        {/* BRAND */}
        <motion.div variants={item}>
          <div className="flex items-center gap-2 mb-4">
            <Crown className="text-amber-500" />
            <h3 className="font-bold text-lg">TIRUPPUR GARMENTS</h3>
          </div>
          <p className="text-sm mb-4">
            Premium quality garments directly from Tiruppur manufacturers.
          </p>

          <div className="flex gap-3">
            <a href="https://www.instagram.com/tiruppur_garments_/" target="_blank">
              <Instagram className="hover:text-pink-500" />
            </a>
            <a href="https://www.facebook.com/tiruppurgarmentstg" target="_blank">
              <Facebook className="hover:text-blue-600" />
            </a>
          </div>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div variants={item}>
          <h4 className="font-semibold mb-4 uppercase">Quick Links</h4>
          <ul className="space-y-5 text-sm">
            {QUICK_LINKS.map(link => (
              <li key={link.label}>
                <Link to={link.path} className="hover:text-amber-500 flex items-center gap-2">
                  <link.icon size={14} /> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CATEGORIES */}
        <motion.div variants={item}>
          <h4 className="font-semibold mb-4 uppercase">Categories</h4>
          {loading ? (
            <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
          ) : (
            <ul className="space-y-5 text-sm max-h-52 overflow-y-auto">
              {categories.map(cat => (
                <li
                  key={cat.id}
                  className="cursor-pointer hover:text-amber-500"
                  onClick={() =>
                    navigate(`/shop/${cat.name.toLowerCase().replace(/\s+/g, "-")}`)
                  }
                >
                  {cat.name}
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* SUBCATEGORIES */}
        <motion.div variants={item}>
          <h4 className="font-semibold mb-4 uppercase">Subcategories</h4>
          <ul className="space-y-5 scrollbar-hide text-sm max-h-52 overflow-y-auto">
            {subcategories.map(sub => (
              <li
                key={sub.id}
                className="cursor-pointer hover:text-amber-500"
                onClick={() =>
                  navigate(`/shop?subcategory=${encodeURIComponent(sub.name)}`)
                }
              >
                {sub.name}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CONTACT */}
        <motion.div variants={item}>
          <h4 className="font-semibold mb-4 uppercase">Contact</h4>
          <ul className="space-y-5 text-sm">
            <li className="flex gap-2">
              <Mail size={16} className="text-amber-500" />
              retail@tiruppurgarments.in
            </li>
            <li className="flex gap-2">
              <Phone size={16} className="text-amber-500" />
              +91 96774 11007
            </li>
            <li className="flex gap-2">
              <MapPin size={32} className="text-amber-500" />
              8/2514 . Thiyagi Kumaran St, Pandian Nagar , Tiruppur , Tamilnadu  - 641602
            </li>
            <li className="flex gap-2">
              <Clock size={16} className="text-amber-500" />
              Mon – Sun : 9AM – 8PM
            </li>
          </ul>
        </motion.div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-200 dark:border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Tiruppur Garments. All rights reserved.</p>

          <div className="flex gap-4 flex-wrap">
            {POLICY_LINKS.map(p => (
              <Link key={p.label} to={p.path} className="hover:text-amber-500">
                {p.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default memo(Footer);
