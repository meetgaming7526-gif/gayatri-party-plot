"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Calendar } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Venue", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "Gallery", href: "/gallery" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(212,175,55,0.03)] border-b border-gold-500/10 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Elegant Luxury Logo */}
            <Link href="/" className="flex flex-col group relative">
              <span className={`font-serif tracking-[0.2em] leading-none transition-colors duration-300 ${
                scrolled ? "text-luxury-black" : "text-luxury-black lg:text-white"
              } text-xl sm:text-2xl font-bold`}>
                GAYATRI
              </span>
              <span className="font-serif tracking-[0.3em] text-[8px] sm:text-[9px] text-gold-500 font-bold mt-1 uppercase">
                Party Plot &bull; Venue
              </span>
            </Link>

            {/* Desktop Navigation Link Items */}
            <nav className="hidden lg:flex space-x-8 items-center">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 ${
                      isActive
                        ? "text-gold-500"
                        : scrolled
                        ? "text-neutral-700 hover:text-gold-500"
                        : "text-neutral-200 hover:text-gold-300"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBorder"
                        className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-gold-600 to-gold-400"
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA Actions */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:+919876543210"
                className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest py-3 px-5 rounded-full border transition-all duration-300 ${
                  scrolled
                    ? "border-neutral-200 text-neutral-700 hover:border-gold-500 hover:text-gold-500"
                    : "border-white/20 text-white hover:border-gold-300 hover:text-gold-300"
                }`}
              >
                <Phone size={12} className="text-gold-500" />
                <span>Call Now</span>
              </a>
              <Link
                href="/contact?visit=true"
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white bg-gold-500 hover:bg-gold-600 transition-all duration-300 py-3 px-6 rounded-full shadow-lg shadow-gold-500/10 hover:shadow-gold-500/20 hover:-translate-y-0.5"
              >
                <Calendar size={12} />
                <span>Book a Visit</span>
              </Link>
            </div>

            {/* Hamburger for Mobile viewport */}
            <div className="flex lg:hidden items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-md transition-colors ${
                  scrolled
                    ? "text-luxury-black hover:text-gold-500"
                    : "text-luxury-black lg:text-white hover:text-gold-300"
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-luxury-black/60 backdrop-blur-md lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 180 }}
              className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white/95 backdrop-blur-lg shadow-2xl p-8 flex flex-col justify-between border-l border-gold-500/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mt-16 space-y-8">
                {/* Brand Logo in Menu */}
                <div className="flex flex-col border-b border-gold-100 pb-6">
                  <span className="font-serif tracking-[0.2em] text-luxury-black text-xl font-bold">
                    GAYATRI
                  </span>
                  <span className="font-serif tracking-[0.3em] text-[8px] text-gold-500 font-bold uppercase mt-1">
                    Party Plot &bull; Venue
                  </span>
                </div>

                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`text-base font-serif tracking-widest py-2 border-b border-neutral-100/50 transition-all ${
                          isActive
                            ? "text-gold-500 font-semibold pl-2"
                            : "text-neutral-800 hover:text-gold-500 hover:pl-2"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2.5 w-full text-center text-[10px] font-bold uppercase tracking-wider py-4 rounded-full border border-neutral-200 text-neutral-800 hover:bg-neutral-50 transition-colors"
                >
                  <Phone size={14} className="text-gold-500" />
                  <span>Call +91 98765 43210</span>
                </a>
                <Link
                  href="/contact?visit=true"
                  className="flex items-center justify-center gap-2.5 w-full text-center text-[10px] font-bold uppercase tracking-wider text-white bg-gold-500 hover:bg-gold-600 transition-colors py-4 rounded-full shadow-lg shadow-gold-500/10"
                >
                  <Calendar size={14} />
                  <span>Book a Private Visit</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
