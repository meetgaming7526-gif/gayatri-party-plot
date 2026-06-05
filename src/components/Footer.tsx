import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black text-neutral-300 border-t border-gold-900/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex flex-col">
              <span className="font-serif tracking-widest leading-none text-white text-2xl font-bold">
                GAYATRI
              </span>
              <span className="font-serif tracking-[0.25em] text-[10px] text-gold-400 font-semibold mt-0.5">
                PARTY PLOT
              </span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed font-light mt-2">
              Gayatri Party Plot is a premier luxury wedding lawn and event venue, crafting unforgettable royal celebrations and milestones on Dahej Bypass Road, Bharuch, Gujarat.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold-950 flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold-950 flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.85z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-gold-950 flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-500 transition-all duration-300"
                aria-label="YouTube"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.524 3.545 12 3.545 12 3.545s-7.525 0-9.387.51A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108c1.862.51 9.387.51 9.387.51s7.525 0 9.387-.51a3.003 3.003 0 0 0 2.11-2.108c.502-1.907.502-5.837.502-5.837s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-white text-base tracking-wider uppercase font-semibold mb-6 border-b border-gold-950 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-gold-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors duration-300">
                  About Venue
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-gold-400 transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-gold-400 transition-colors duration-300">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400 transition-colors duration-300">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-gold-400 transition-colors duration-300">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors duration-300">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="font-serif text-white text-base tracking-wider uppercase font-semibold mb-6 border-b border-gold-950 pb-2 inline-block">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link href="/services#weddings" className="hover:text-gold-400 transition-colors duration-300">
                  Royal Weddings
                </Link>
              </li>
              <li>
                <Link href="/services#receptions" className="hover:text-gold-400 transition-colors duration-300">
                  Grand Receptions
                </Link>
              </li>
              <li>
                <Link href="/services#engagements" className="hover:text-gold-400 transition-colors duration-300">
                  Luxury Engagements
                </Link>
              </li>
              <li>
                <Link href="/services#birthday-parties" className="hover:text-gold-400 transition-colors duration-300">
                  Anniversaries & Birthdays
                </Link>
              </li>
              <li>
                <Link href="/services#corporate-events" className="hover:text-gold-400 transition-colors duration-300">
                  Corporate Galas & Meets
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-4">
            <h4 className="font-serif text-white text-base tracking-wider uppercase font-semibold mb-2 border-b border-gold-950 pb-2 inline-block">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-neutral-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Bh. Anand restaurant, near Mipco chokadi, Dahej Bypass Rd, Bharuch, Gujarat 392015
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold-500 shrink-0" />
                <a href="mailto:info@gayatripartyplot.com" className="hover:text-gold-400 transition-colors">
                  info@gayatripartyplot.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-gold-500 shrink-0 mt-0.5" />
                <span>
                  Office Hours:<br />
                  Mon - Sun: 9:00 AM - 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider and bottom section */}
        <div className="border-t border-neutral-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 space-y-4 md:space-y-0">
          <p>© {currentYear} Gayatri Party Plot. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-gold-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-500 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
