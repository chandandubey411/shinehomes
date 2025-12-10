import React from "react";
import { motion } from "framer-motion";
import logo from '../assets/logo.png'


export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 mt-16 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Shinee Homess"
                className="h-14 w-14 rounded-md object-cover shadow"
              />

              <div>
                <h2 className="text-xl font-bold text-white">Shinee Homess</h2>
                <p className="text-xs text-slate-400">Indirapuram, Ghaziabad</p>
              </div>
            </div>

            <p className="text-slate-400 mt-4 text-sm leading-relaxed">
              Trusted real estate builders & consultants offering rentals, sales,
              purchase assistance and commercial property solutions across Indirapuram.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 classname="font-semibold text-white text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-emerald-400">Home</a></li>
              <li><a href="/properties" className="hover:text-emerald-400">Properties</a></li>
              <li><a href="/about" className="hover:text-emerald-400">About</a></li>
              <li><a href="/services" className="hover:text-emerald-400">Services</a></li>
              <li><a href="/contact" className="hover:text-emerald-400">Contact</a></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-semibold text-white text-lg mb-3">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-emerald-400">Property Rental Service</li>
              <li className="hover:text-emerald-400">Property Purchase Assistance</li>
              <li className="hover:text-emerald-400">Real Estate Consultation</li>
              <li className="hover:text-emerald-400">Commercial Property Deals</li>
              <li className="hover:text-emerald-400">Property Sales</li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-semibold text-white text-lg mb-3">Contact Info</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-300">
                2nd Floor, Plot 15, Mayur Vihar, Niti Khand 2, Indirapuram, Ghaziabad
              </li>
              <li>
                <a href="tel:07838131887" className="hover:text-emerald-400">Phone: 9311237267</a>
              </li>
              <li>
                <a href="mailto:info@shineehomess.com" className="hover:text-emerald-400">
                  Email: info@shineehomess.com
                </a>
              </li>
              <li className="text-slate-300">Open: Daily 9am – 8pm</li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 mt-10 mb-4"></div>

        {/* Bottom Section */}
        <div className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Shinee Homess — All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
