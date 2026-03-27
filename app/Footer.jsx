import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      {/* 🔹 Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid gap-10 md:grid-cols-4">

        {/* 🔸 Company Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Aproposdrive Tech </h2>
          <p className="text-sm">
            We build modern EV solutions, motor controllers, and scalable
            technology for the future of mobility.
          </p>
        </div>

        {/* 🔸 Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-blue-400">About</Link></li>
            <li><Link href="/service" className="hover:text-blue-400">Services</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
          </ul>
        </div>

        {/* 🔸 Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-400 cursor-pointer">EV Design</li>
            <li className="hover:text-blue-400 cursor-pointer">Motor Control</li>
            <li className="hover:text-blue-400 cursor-pointer">Testing</li>
            <li className="hover:text-blue-400 cursor-pointer">Development</li>
          </ul>
        </div>

        {/* 🔸 Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p className="text-sm">📍 Pune, India</p>
          <p className="text-sm">📞 +91 98765 43210</p>
          <p className="text-sm">✉️ info@company.com</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <span className="hover:text-blue-400 cursor-pointer">🌐</span>
            <span className="hover:text-blue-400 cursor-pointer">🔗</span>
            <span className="hover:text-blue-400 cursor-pointer">📘</span>
          </div>
        </div>

      </div>

      {/* 🔹 Bottom Section */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © 2026 Aproposdrive Tech. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;