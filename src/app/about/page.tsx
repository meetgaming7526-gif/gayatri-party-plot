"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Calendar, Users, MapPin, Sparkles, Building } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Lawn Space", value: "50,000+ sq ft", icon: Sparkles },
    { label: "Guest Capacity", value: "up to 5,000", icon: Users },
    { label: "Valet Parking", value: "300+ vehicles", icon: ShieldCheck },
    { label: "Guest Suites", value: "2 AC Suites", icon: Building },
  ];

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/90" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-semibold">
            About Our Venue
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Gayatri Party Plot
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Venue Overview & Story */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Story text */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-gold-500"></span>
                <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-semibold">
                  Our Legacy
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black tracking-wide leading-tight">
                Crafting Grand Celebrations in Bharuch
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed tracking-wide">
                Gayatri Party Plot was founded with a singular vision: to create an exceptional, world-class outdoor celebration lawn that brings luxury, elegance, and scale to Bharuch, Gujarat. Situated strategically on the Dahej Bypass Road, our venue eliminates standard city traffic worries, offering a smooth arrival experience for hosts and guests.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed tracking-wide">
                Over the years, we have hosted hundreds of royal weddings, grand receptions, and elite corporate annual meets. We pride ourselves on offering not just space, but a complete ecosystem of celebration. This includes custom staging setups, luxury air-conditioned groom/bride suites, dedicated food catering space, and parking facilities.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed tracking-wide">
                We believe in providing maximum flexibility. Hosts can hire our venue and customize their decorators and caterers from our elite vendor panel or work with their own designers to construct breathtaking custom worlds.
              </p>
            </div>

            {/* Collage / Image */}
            <div className="relative h-[350px] sm:h-[450px] lg:h-[500px]">
              <div className="absolute inset-0 border border-gold-500/10 translate-x-4 -translate-y-4" />
              <div
                className="absolute inset-0 bg-cover bg-center rounded shadow-xl"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop')`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Venue Specifications & Stats */}
      <section className="py-20 bg-white border-y border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-semibold">
              Venue Specs
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black mt-2">
              Capacity & Features
            </h2>
            <div className="w-16 h-[1px] bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-luxury-cream border border-gold-100/40 p-6 sm:p-8 rounded-xl text-center flex flex-col items-center justify-center space-y-4 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center text-gold-500">
                    <Icon size={24} />
                  </div>
                  <div>
                    <div className="font-serif text-xl sm:text-2xl font-bold text-luxury-black">
                      {stat.value}
                    </div>
                    <div className="text-xs text-neutral-400 font-sans tracking-widest uppercase mt-1">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-semibold">
              Our Values
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black mt-2">
              What Defines Us
            </h2>
            <div className="w-16 h-[1px] bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 border border-gold-100/30 rounded-xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-luxury-black border-b border-gold-100 pb-3">
                Uncompromising Elegance
              </h3>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">
                We maintain our lawns, changing suites, pathways, and structural frames to the highest luxury standards, ensuring every angle serves as a picturesque wedding backdrop.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 border border-gold-100/30 rounded-xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-luxury-black border-b border-gold-100 pb-3">
                Guest Hospitality
              </h3>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">
                From spacious catering areas for chefs to ample VVIP seating, valet parking, and round-the-clock venue coordinators, we design for guest convenience.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 border border-gold-100/30 rounded-xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-luxury-black border-b border-gold-100 pb-3">
                Strategic Accessibility
              </h3>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">
                Located on the Dahej Bypass Road highway, we provide direct bypass accessibility. This prevents city gridlocks, giving your wedding procession a smooth, uninterrupted run.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-20 bg-luxury-black text-white text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold">
            Visit Gayatri Party Plot
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide">
            Experience the Lawn in Person
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-300 max-w-xl mx-auto font-light leading-relaxed">
            There is nothing quite like standing in the middle of our expansive lush green lawn to visualize your grand stage. Book a private tour with our manager.
          </p>
          <div className="pt-4">
            <Link
              href="/contact?visit=true"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-widest rounded-full transition-colors shadow-lg shadow-gold-500/20"
            >
              <Calendar size={16} />
              <span>Schedule Site Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
