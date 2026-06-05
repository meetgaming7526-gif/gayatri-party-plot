"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyBooking() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky widgets after scrolling 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Desktop Right Side Sticky Badge */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block"
          >
            <Link
              href="/contact?visit=true"
              className="flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white text-[10px] font-bold uppercase tracking-widest py-4 px-6 rounded-l-2xl shadow-xl shadow-gold-500/20 transition-all hover:pr-8"
            >
              <Calendar size={12} />
              <span>Book a Private Tour</span>
            </Link>
          </motion.div>

          {/* Mobile Bottom Sticky Action Bar */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed bottom-0 left-0 w-full z-45 bg-white/95 backdrop-blur-lg border-t border-gold-500/10 p-3.5 flex sm:hidden justify-between items-center shadow-[0_-10px_30px_rgba(12,11,10,0.08)]"
          >
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-neutral-200 text-neutral-800 text-[10px] font-bold uppercase tracking-wider w-[46%]"
            >
              <Phone size={12} className="text-gold-500" />
              <span>Call Now</span>
            </a>
            <Link
              href="/contact?visit=true"
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gold-500 text-white text-[10px] font-bold uppercase tracking-wider w-[50%] shadow-md shadow-gold-500/15"
            >
              <Calendar size={12} />
              <span>Book Visit</span>
            </Link>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
