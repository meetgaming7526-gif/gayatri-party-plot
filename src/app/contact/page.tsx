"use client";

import React from "react";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const getWhatsAppLink = () => {
    const phoneNumber = "919662512077";
    const message = "Hello Gayatri Party Plot, I would like to inquire about booking the lawn for an upcoming event. Please let me know the booking details.";
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="pt-20">
      {/* 1. Page Header */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1505232458627-5671a58a7040?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/95" />
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 block font-semibold">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-wide">
            Contact Us
          </h1>
          <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-6" />
        </div>
      </section>

      {/* 2. Form & Info grid */}
      <section className="py-20 sm:py-28 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Direct Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-gold-500"></span>
                  <span className="font-serif text-gold-500 uppercase tracking-widest text-[11px] font-bold">
                    Connect With Us
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-luxury-black tracking-wide">
                  Let&apos;s Design Your Dream Event
                </h2>
                <p className="text-sm text-neutral-500 font-light leading-relaxed">
                  Have questions about venue capacities, decorator panels, or catering guidelines? Reach out directly, and our venue manager will help you step-by-step.
                </p>
              </div>

              {/* Info Items List */}
              <div className="space-y-6">
                {/* Item 1: Address */}
                <div className="flex gap-4 items-start p-4 bg-white border border-gold-100/20 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-800 uppercase tracking-wider">
                      Venue Location
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mt-1">
                      Bh. Anand restaurant, near Mipco chokadi, Dahej Bypass Rd, Bharuch, Gujarat 392015
                    </p>
                  </div>
                </div>

                {/* Item 2: Phone */}
                <div className="flex gap-4 items-start p-4 bg-white border border-gold-100/20 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-800 uppercase tracking-wider">
                      Call Coordinator
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      <a href="tel:+919662512077" className="hover:text-gold-500 transition-colors font-semibold">
                        +91 96625 12077
                      </a>
                    </p>
                  </div>
                </div>

                {/* Item 3: Email */}
                <div className="flex gap-4 items-start p-4 bg-white border border-gold-100/20 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-800 uppercase tracking-wider">
                      Email Address
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
                      <a href="mailto:info@gayatripartyplot.com" className="hover:text-gold-500 transition-colors">
                        info@gayatripartyplot.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Item 4: Operating Hours */}
                <div className="flex gap-4 items-start p-4 bg-white border border-gold-100/20 rounded-xl shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-gold-50 flex items-center justify-center text-gold-500 shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-800 uppercase tracking-wider">
                      Office Timings
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed mt-1">
                      Monday to Sunday: 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Quick Chat */}
              <div className="pt-4">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-semibold uppercase tracking-widest rounded-lg shadow-lg transition-colors cursor-pointer"
                >
                  <MessageCircle size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full Map Section */}
      <section className="bg-white p-4 sm:p-6 border-t border-gold-100/40 h-[400px] sm:h-[500px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.8821950005703!2d72.96918809999999!3d21.6880004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc08560000001%3A0xe54d8960ea77ff43!2sGayatri%20Party%20Plot!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full rounded-xl shadow-lg border border-gold-100/20"
        ></iframe>
      </section>
    </div>
  );
}
