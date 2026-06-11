"use client";

import React from "react";
import { motion } from "framer-motion";
import { packages } from "@/data/packages";
import { Check, Info, Phone, Calendar } from "lucide-react";
import Link from "next/link";

export default function PackagesPage() {
  const getWhatsAppLink = (packageName: string) => {
    const phoneNumber = "919876543210";
    const message = `Hello Gayatri Party Plot, I would like to inquire about the pricing, terms, and availability of the "${packageName}". Please share details.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-semibold">
            Pricing & Packages
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Our Packages
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Package Grid Section */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-semibold">
              Select Your Plan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black mt-2">
              Bespoke Event Packages
            </h2>
            <div className="w-16 h-[1px] bg-gold-500 mx-auto mt-4" />
            <p className="text-sm text-neutral-500 font-light mt-4 tracking-wide">
              Whether you wish for a fully coordinated royal staging or a flexible rental setup, we have a plan for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`bg-white border rounded-2xl p-6 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden ${
                  pkg.popular ? "border-gold-500 ring-1 ring-gold-500/35" : "border-gold-100/50"
                }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gold-500 text-white text-[10px] font-semibold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  {/* Package Headers */}
                  <div>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full">
                      {pkg.priceType}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-luxury-black mt-3">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-gold-600 font-medium tracking-wide mt-1 italic">
                      {pkg.tagline}
                    </p>
                    <div className="w-8 h-[1px] bg-gold-200 mt-3" />
                  </div>

                  <p className="text-sm text-neutral-600 font-light leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                      Package Inclusions:
                    </h4>
                    {/* Features list */}
                    <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 font-medium">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check size={16} className="text-gold-500 shrink-0 mt-0.5" />
                          <span className="leading-tight">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="mt-10 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppLink(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow text-center py-3 bg-gold-500 hover:bg-gold-600 text-white text-xs font-semibold uppercase tracking-widest rounded-lg shadow-md transition-colors"
                  >
                    Inquire Availability
                  </a>
                  <Link
                    href="/contact"
                    className="text-center py-3 px-6 border border-neutral-200 hover:border-gold-500 hover:text-gold-500 text-xs font-semibold uppercase tracking-widest rounded-lg text-neutral-700 transition-colors"
                  >
                    Custom Request
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vendor Panel info */}
      <section className="py-20 bg-luxury-black text-white text-center border-t border-gold-900/30">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="w-12 h-12 rounded-full bg-gold-950 flex items-center justify-center text-gold-500 mx-auto">
            <Info size={24} />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide">
            Catering & Decoration Policy
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-300 max-w-xl mx-auto font-light leading-relaxed">
            At Gayatri Party Plot, we value flexibility. You can choose from our highly recommended and vetted luxury decorators and caterers panel, or onboard your preferred licensed planners.
          </p>
          <div className="pt-2">
            <a
              href="tel:+919662512077"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400 hover:text-gold-500"
            >
              <Phone size={14} />
              <span>Talk to Venue Coordinator</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
