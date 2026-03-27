"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  const menuItems = ["Home", "About", "Contact", "Service"];

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
      
      <nav className="flex justify-between items-center px-6 md:px-16 py-4 text-white">

        {/* 🔹 Logo */}
        <motion.h1 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent"
        >
          Aproposdrive Tech
        </motion.h1>

        {/* 🔹 Desktop Menu */}
        <ul className="hidden md:flex gap-6 md:gap-10 font-medium">
          {menuItems.map((item, i) => (
            <motion.li 
              key={i}
              whileHover={{ scale: 1.1 }}
              className="relative group"
            >
              <Link href={item === "Home" ? "/" : `/${item.toLowerCase()}`}>
                <span className="transition duration-300 group-hover:text-blue-400">
                  {item}
                </span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* 🔹 Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? "✖" : "☰"}
          </button>
        </div>

      </nav>

      {/* 🔹 Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/90 text-white px-6 py-6 space-y-4"
        >
          {menuItems.map((item, i) => (
            <Link
              key={i}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-lg hover:text-blue-400"
            >
              {item}
            </Link>
          ))}
        </motion.div>
      )}

    </header>
  );
};

export default Navigation;