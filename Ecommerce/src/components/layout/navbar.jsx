import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false); // Mobile menu visibility toggle
  const [hoverTab, setHoverTab] = useState(null); // Active desktop hover tracker

  // 1. Core static structural navigation links
  const menuItem = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "Products", path: "/products" },
    { name: "Top Deals", path: "/top-deals" },
  ];

  // 2. Future-proof Dynamic Dropdown Data Object
  const [dropdownData, setDropdownData] = useState({
    Shop: [
      { label: "All Products", link: "/shop" },
      { label: "New Arrivals", link: "/shop/new" },
      { label: "Best Sellers", link: "/shop/trending" },
    ],
    Categories: [
      { label: "Electronics", link: "/categories/electronics" },
      { label: "Apparel", link: "/categories/apparel" },
      { label: "Home Decor", link: "/categories/home" },
    ],
    Products: [
      { label: "Trending", link: "/products/trending" },
      { label: "On Sale", link: "/products/sale" },
    ],
  });

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <h1 className="text-2xl font-light text-black uppercase tracking-tight select-none">
            nexro
          </h1>

          {/* Main Desktop Navigation Menu */}
          <ul
            onMouseLeave={() => setHoverTab(null)}
            className="hidden md:flex relative items-center gap-8"
          >
            {menuItem.map((item) => {
              // Safety check: Determine if this tab has relational dropdown data available
              const hasDropdown = dropdownData[item.name];
              const isHovered = hoverTab === item.name;

              return (
                <li
                  key={item.name}
                  className="relative py-2 cursor-pointer"
                  onMouseEnter={() => setHoverTab(item.name)}
                >
                  {/* Link Text Display Element */}
                  <span className="text-sm font-medium text-gray-600 hover:text-black transition-colors duration-200 select-none">
                    {item.name}
                  </span>

                  {/* 1. Left-to-Right Loading Bar Style Underline Animation */}
                  {isHovered && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.25, 1, 0.5, 1], // Custom premium easing curve
                      }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-black origin-left"
                    />
                  )}

                  {/* 2. Micro-Scaling Dropdown Panel Animation wrapper */}
                  <AnimatePresence>
                    {isHovered && hasDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-2 min-w-50 bg-white border border-gray-100 shadow-xl rounded-xl p-2 z-50 origin-top-left"
                      >
                        {/* Dynamic Sub-items list parsing engine */}
                        <ul className="flex flex-col gap-1">
                          {hasDropdown.map((subItem, index) => (
                            <li key={index}>
                              <a
                                href={subItem.link}
                                className="block px-4 py-2 text-sm text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
                              >
                                {subItem.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
