"use client";

import React from "react";
import { motion } from "framer-motion";
import { services } from "@/data/services";
import { Check, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const getWhatsAppLink = (serviceTitle: string) => {
    const phoneNumber = "919876543210";
    const message = `Hello Gayatri Party Plot, I am interested in inquiring about hosting a "${serviceTitle}" at your venue. Please share availability and rates.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-semibold">
            Venue Configurations
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Our Services
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Services List (Alternating Layout) */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 sm:space-y-36">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                id={service.id}
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center scroll-mt-28"
              >
                {/* Image (Orders dynamically based on alternating index) */}
                <div
                  className={`lg:col-span-6 relative h-[300px] sm:h-[400px] rounded-xl overflow-hidden shadow-xl border border-gold-100/30 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url('${service.imageUrl}')` }}
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-gold-600 border border-gold-100 uppercase tracking-widest">
                    Capacity: {service.capacity}
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-6 bg-gold-500"></span>
                    <span className="font-serif text-gold-500 uppercase tracking-widest text-[11px] font-bold">
                      Luxury Celebrations
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-black tracking-wide">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                    {service.longDescription}
                  </p>

                  {/* Bullet features */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-700 font-medium">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check size={16} className="text-gold-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Buttons */}
                  <div className="pt-4 flex flex-wrap gap-4">
                    <a
                      href={getWhatsAppLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white text-xs font-semibold uppercase tracking-widest rounded-full shadow-md transition-colors"
                    >
                      Inquire on WhatsApp
                    </a>
                    <Link
                      href="/contact"
                      className="px-6 py-3 border border-neutral-300 text-neutral-700 hover:border-gold-500 hover:text-gold-500 transition-colors text-xs font-semibold uppercase tracking-widest rounded-full flex items-center gap-1.5"
                    >
                      <span>Custom Quote</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Venue Layout Banner */}
      <section className="py-20 bg-luxury-black text-white text-center border-t border-gold-900/30">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold">
            Lawn Layout & Layouts
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
            Designed to Accommodate Your Scale
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-300 max-w-xl mx-auto font-light leading-relaxed">
            Our vast lawn shape allows multiple stage positioning options. We offer separate entrances for wedding processions and catering services to ensure zero overlapping.
          </p>
          <div className="pt-4">
            <Link
              href="/contact?visit=true"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-widest rounded-full transition-colors shadow-lg"
            >
              <Calendar size={16} />
              <span>Book Virtual Staging Demo</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
