"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, ChevronDown, Image as ImageIcon, Star, Award } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax Hooks
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], ["0%", "30%"]);
  const scaleBg = useTransform(scrollY, [0, 1000], [1.03, 1.15]);
  const opacityContent = useTransform(scrollY, [0, 500], [1, 0]);
  const yContent = useTransform(scrollY, [0, 500], [0, -60]);

  // Primary hero image — encoded for spaces in filename
  const heroImage = "/images/hero/WhatsApp%20Image%202026-06-05%20at%204.51.11%20PM%20(10).jpeg";

  return (
    <section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-luxury-black"
    >
      {/* Background Container (Parallax Animated) */}
      <motion.div
        style={{ y: yBg, scale: scaleBg }}
        className="absolute inset-0 w-full h-full select-none pointer-events-none"
      >
        {/* Dark Vignette Overlay — sits above the image, below content */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75 z-10" />

        {/*
          Real Gayatri Party Plot hero image.
          Next.js <Image> with fill + object-cover replaces the video/poster.
          The video element is kept below as a progressive enhancement —
          if you add a real .mp4 later, uncomment it and it will layer on top.
        */}
        <Image
          src={heroImage}
          alt="Gayatri Party Plot — Bharuch's Premier Wedding Venue"
          fill
          priority
          quality={90}
          className="object-cover object-center opacity-80"
          sizes="100vw"
        />

        {/*
          ── Optional future video upgrade ──
          When you have a real venue video, uncomment this block.
          It will overlay the image automatically (z-index stacking).

          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-80 z-[1]"
          >
            <source src="/videos/gayatri-venue.mp4" type="video/mp4" />
          </video>
        */}
      </motion.div>

      {/* Decorative Luxury Frames */}
      <div className="absolute inset-6 border border-gold-500/10 pointer-events-none z-20" />
      <div className="absolute inset-8 border border-gold-500/20 pointer-events-none z-20 hidden sm:block" />

      {/* Hero Content Area */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-30 max-w-5xl mx-auto px-4 text-center text-white flex flex-col items-center mt-12 sm:mt-16"
      >
        {/* Trust Badge / Sub-label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-950/45 backdrop-blur-md border border-gold-500/30 mb-6 sm:mb-8"
        >
          <span className="flex text-gold-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} fill="currentColor" className="mr-0.5" />
            ))}
          </span>
          <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-widest text-gold-200">
            Bharuch&apos;s Premier Wedding Destination
          </span>
        </motion.div>

        {/* Cinematic Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-wider leading-[1.15] mb-6 sm:mb-8"
        >
          Celebrate Royalty <br />
          <span className="text-gold-400 italic font-medium font-serif tracking-wide">
            On the Bypass
          </span>
        </motion.h1>

        {/* Description Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-sans text-xs sm:text-sm md:text-base text-neutral-300 max-w-2xl mx-auto font-light leading-relaxed mb-10 sm:mb-12 tracking-wider"
        >
          Step into a world of ultimate refinement. Gayatri Party Plot offers over 50,000 square feet of immaculate event lawn, majestic stage craft, and elite suites, perfect for your grand fairytale wedding.
        </motion.p>

        {/* Luxury CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto mb-16"
        >
          <Link
            href="/contact?visit=true"
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white text-[11px] font-bold uppercase tracking-widest rounded-full transition-all duration-300 shadow-xl shadow-gold-500/25 hover:shadow-gold-500/40 hover:-translate-y-0.5"
          >
            <Calendar size={14} />
            <span>Book Private Tour</span>
          </Link>
          <Link
            href="/gallery"
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-white text-[11px] font-bold uppercase tracking-widest rounded-full border border-white/20 hover:border-white transition-all duration-300 hover:-translate-y-0.5"
          >
            <ImageIcon size={14} className="text-gold-400" />
            <span>View Resort Gallery</span>
          </Link>
        </motion.div>

        {/* Bottom Trust Indicators Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="grid grid-cols-3 gap-6 sm:gap-12 w-full max-w-3xl border-t border-white/10 pt-8 text-neutral-400 text-center font-sans tracking-widest text-[9px] sm:text-[10px] uppercase font-bold"
        >
          <div className="flex flex-col items-center">
            <span className="text-white text-base sm:text-lg mb-1 flex items-center gap-1 font-serif">
              4.9 <Star size={12} className="text-gold-500" fill="currentColor" />
            </span>
            <span>Google Rating</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-2">
            <span className="text-white text-base sm:text-lg mb-1 flex items-center gap-1 font-serif">
              5,000+
            </span>
            <span>Guests Capacity</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white text-base sm:text-lg mb-1 flex items-center gap-1 font-serif">
              Award <Award size={12} className="text-gold-500" />
            </span>
            <span>Top Rated Venue</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Down Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 cursor-pointer hidden md:flex flex-col items-center"
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight - 80,
            behavior: "smooth",
          });
        }}
      >
        <ChevronDown size={22} className="text-gold-500" />
      </motion.div>
    </section>
  );
}