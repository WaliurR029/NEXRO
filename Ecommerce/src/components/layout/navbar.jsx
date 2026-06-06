import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false); // Mobile menu visibility toggle
  const [hoverTab, setHoverTab] = useState(null); // Active desktop hover tracker
  const [activeMobileSub, setActiveMobileSub] = useState(null);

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
      <div className="max-w-7xl mx-auto px-6 py-4 relative">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <h1 className="text-2xl font-light text-black uppercase tracking-tight select-none">
            nexro
          </h1>

          {/* ==================== DESKTOP MENU ==================== */}
          {/* Cleaned: Removed the mobile button and mobile menu tracking states out of here */}
          <ul
            onMouseLeave={() => setHoverTab(null)}
            className="hidden md:flex relative items-center gap-8"
          >
            {menuItem.map((item) => {
              const hasDropdown = dropdownData[item.name];
              const isHovered = hoverTab === item.name;

              return (
                <li
                  key={item.name}
                  className="relative py-2 cursor-pointer"
                  onMouseEnter={() => setHoverTab(item.name)}
                >
                  <span className="text-sm font-medium text-gray-600 hover:text-black transition-colors duration-200 select-none">
                    {item.name}
                  </span>

                  {/* Underline Slide Tracking Animation */}
                  {isHovered && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.4,
                        ease: [0.25, 1, 0.5, 1],
                      }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-black origin-left"
                    />
                  )}

                  {/* Desktop Dropdown Panels */}
                  <AnimatePresence>
                    {isHovered && hasDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-2 min-w-50 bg-white border border-gray-100 shadow-xl rounded-xl p-2 z-50 origin-top-left"
                      >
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

          {/* ==================== MOBILE HAMBURGER BUTTON ==================== */}
          <button
            onClick={() => setOpen(!open)}
            className="block md:hidden text-black focus:outline-none p-2 select-none"
          >
            {open ? (
              <span className="text-2xl font-bold">✕</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>
        </div>

        {/* ==================== MOBILE OVERLAY DROPDOWN ==================== */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 overflow-hidden z-40"
            >
              <ul className="flex flex-col p-6 gap-4">
                {menuItem.map((item) => {
                  const hasDropdown = dropdownData[item.name];
                  const isSubOpen = activeMobileSub === item.name;

                  return (
                    <li
                      key={item.name}
                      className="border-b border-gray-50 pb-2 flex flex-col"
                    >
                      {/* Main Item Row Header */}
                      <div
                        className="flex justify-between items-center w-full py-1 cursor-pointer"
                        onClick={() => {
                          if (hasDropdown) {
                            // Toggle accordion view open/close if dropdown sets exist
                            setActiveMobileSub(isSubOpen ? null : item.name);
                          } else {
                            // Normal link redirection routing for Home / Top Deals
                            setOpen(false);
                            window.location.href = item.path;
                          }
                        }}
                      >
                        <span className="text-lg font-medium text-gray-700">
                          {item.name}
                        </span>

                        {/* Visual arrow indicator showing if sub-items are open */}
                        {hasDropdown && (
                          <motion.span
                            animate={{ rotate: isSubOpen ? 180 : 0 }}
                            className="text-gray-400 text-sm font-bold"
                          >
                            ↓
                          </motion.span>
                        )}
                      </div>

                      {/* Collapsible Sub-item Panel Grid */}
                      <AnimatePresence>
                        {isSubOpen && hasDropdown && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col gap-2 pl-4 pt-2 pb-1 overflow-hidden"
                          >
                            {hasDropdown.map((subItem, index) => (
                              <li key={index}>
                                <a
                                  href={subItem.link}
                                  onClick={() => setOpen(false)} // Close layout upon redirect tap
                                  className="block text-sm text-gray-500 hover:text-black py-1"
                                >
                                  {subItem.label}
                                </a>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
