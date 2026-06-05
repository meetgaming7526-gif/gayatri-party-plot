"use client";

import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Star, MessageSquareQuote } from "lucide-react";
import Link from "next/link";

export default function TestimonialsPage() {
  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1505232458627-5671a58a7040?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-semibold">
            Kind Words
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Testimonials
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Testimonials Grid Section */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-semibold">
              Client Reviews
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black mt-2">
              Stories from our Hosts
            </h2>
            <div className="w-16 h-[1px] bg-gold-500 mx-auto mt-4" />
            <p className="text-sm text-neutral-500 font-light mt-4 tracking-wide">
              Read real stories of celebrations, weddings, sangeets, and corporate galas successfully hosted at Gayatri Party Plot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white border border-gold-100/30 rounded-2xl p-6 sm:p-10 flex flex-col justify-between relative shadow-lg"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-gold-500/10">
                  <MessageSquareQuote size={48} />
                </div>

                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-gold-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="font-sans text-sm sm:text-base text-neutral-600 font-light italic leading-relaxed relative z-10">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gold-100/30">
                  <div
                    className="w-12 h-12 rounded-full bg-cover bg-center shrink-0 border border-gold-500/20"
                    style={{ backgroundImage: `url('${review.imageUrl}')` }}
                  />
                  <div>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-luxury-black">
                      {review.name}
                    </h4>
                    <p className="text-xs text-neutral-400 font-sans tracking-wide">
                      {review.event} &bull; {review.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Review Callout Banner */}
      <section className="py-20 bg-luxury-black text-white text-center border-t border-gold-900/30">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold">
            Share Your Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide">
            Did you host an event with us?
          </h2>
          <p className="font-sans text-sm sm:text-base text-neutral-300 max-w-xl mx-auto font-light leading-relaxed">
            We would love to hear your feedback. Send us your wedding photo and quote to be featured on our site!
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white text-xs sm:text-sm font-semibold uppercase tracking-widest rounded-full transition-colors shadow-lg"
            >
              <span>Submit Your Feedback</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
