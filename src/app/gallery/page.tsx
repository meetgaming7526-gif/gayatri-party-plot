"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems, GalleryItem } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";

const categories = [
  { id: "all", name: "All Showcase" },
  { id: "weddings", name: "Weddings" },
  { id: "receptions", name: "Receptions" },
  { id: "decorations", name: "Decorations" },
  { id: "lighting", name: "Lighting" },
  { id: "catering", name: "Catering" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Filter gallery items based on active category
  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  // Handle prev click in lightbox
  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedImageIndex === null) return;
    const newIndex =
      selectedImageIndex === 0 ? filteredItems.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(newIndex);
  };

  // Handle next click in lightbox
  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (selectedImageIndex === null) return;
    const newIndex =
      selectedImageIndex === filteredItems.length - 1 ? 0 : selectedImageIndex + 1;
    setSelectedImageIndex(newIndex);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === "Escape") setSelectedImageIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, filteredItems]);

  return (
    <div className="pt-20 bg-luxury-cream min-h-screen">

      {/* 1. Page Header — real venue image as background */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div className="absolute inset-0 select-none pointer-events-none">
          <Image
            src="/images/gallery/WhatsApp%20Image%202026-06-05%20at%204.51.11%20PM%20(7).jpeg"
            alt="Gayatri Party Plot Gallery"
            fill
            priority
            quality={80}
            className="object-cover object-center opacity-40"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-bold">
            Resort Lookbook
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Our Gallery
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Gallery & Filters */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Category Filters Menu */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setSelectedImageIndex(null);
              }}
              className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeCategory === category.id
                  ? "bg-gold-500 text-white shadow-md shadow-gold-500/20"
                  : "bg-white text-neutral-600 hover:text-gold-500 hover:border-gold-500 border border-gold-500/5"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Masonry Image Grid */}
        <motion.div layout className="masonry-cols">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="masonry-item group relative bg-white border border-gold-500/10 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-550 cursor-pointer hover-gold-glow"
                onClick={() => setSelectedImageIndex(index)}
              >
                <div className="relative overflow-hidden w-full">

                  {/* Luxury Glass overlay */}
                  <div className="absolute inset-0 bg-luxury-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-6 z-10">
                    <div className="self-end w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                      <Maximize2 size={14} />
                    </div>
                    {/* Glassmorphic title plate */}
                    <div className="glass-luxury p-4 rounded-lg border border-white/25 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-gold-600 flex items-center gap-1">
                        <Sparkles size={10} />
                        <span>{item.category}</span>
                      </span>
                      <h3 className="font-serif text-sm font-bold text-luxury-black mt-1">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/*
                    Next.js Image with lazy loading.
                    aspect-[4/3] gives the masonry item a natural height;
                    adjust the ratio per image if needed.
                  */}
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      loading="lazy"
                      quality={85}
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* 3. Interactive Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-md flex flex-col justify-between"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Header Close Panel */}
            <div className="w-full p-6 flex justify-between items-center text-white z-10 border-b border-white/5 bg-black/20">
              <div className="flex flex-col">
                <span className="font-serif text-xs tracking-[0.2em] text-gold-400 uppercase font-bold">
                  Gayatri Venue Showcase
                </span>
                <span className="text-[10px] font-sans tracking-wide text-neutral-400 mt-0.5">
                  Image {selectedImageIndex + 1} of {filteredItems.length} &bull; Category:{" "}
                  {filteredItems[selectedImageIndex].category}
                </span>
              </div>
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors text-white cursor-pointer"
                aria-label="Close image modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Lightbox body with layout controls */}
            <div className="flex-grow flex items-center justify-between px-4 sm:px-12 relative">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors text-white z-10 cursor-pointer absolute left-4 sm:left-12"
                aria-label="Previous image"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Central image presentation frame */}
              <div
                className="w-full max-w-4xl max-h-[70vh] flex items-center justify-center p-2 mx-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  key={filteredItems[selectedImageIndex].id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative w-full max-h-[70vh] flex items-center justify-center"
                >
                  {/*
                    Lightbox uses a plain <img> tag intentionally:
                    we don't know the intrinsic dimensions at runtime,
                    and Next.js <Image fill> requires a positioned parent
                    with a known size. The <img> tag is fine here because
                    the image is already downloaded (shown in the grid above).
                  */}
                  <img
                    src={filteredItems[selectedImageIndex].imageUrl}
                    alt={filteredItems[selectedImageIndex].title}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/10"
                  />
                </motion.div>
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors text-white z-10 cursor-pointer absolute right-4 sm:right-12"
                aria-label="Next image"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="w-full bg-black/40 backdrop-blur-sm p-6 text-center text-white z-10 border-t border-white/5">
              <h2 className="font-serif text-base sm:text-lg font-bold text-gold-400">
                {filteredItems[selectedImageIndex].title}
              </h2>
              <p className="text-xs text-neutral-400 font-light max-w-xl mx-auto mt-1 leading-relaxed">
                {filteredItems[selectedImageIndex].description}
              </p>
              <div className="mt-3 text-[9px] text-neutral-500 font-sans tracking-widest uppercase">
                Tip: Use ← or → arrow keys to navigate
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}