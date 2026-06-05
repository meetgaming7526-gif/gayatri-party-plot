"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Hero from "@/components/Hero";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { 
  Check, Star, ShieldCheck, MapPin, Award, Compass, 
  Phone, Calendar, Users, ChevronDown, CheckCircle, HelpCircle, Milestone 
} from "lucide-react";

// FAQ type definition
interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is the guest capacity of Gayatri Party Plot?",
    answer: "Gayatri Party Plot is one of the largest wedding venues in Bharuch. Our expansive manicured green lawn can comfortably host anywhere from 1,000 to over 5,000 guests, making it ideal for grand royal weddings, receptions, and corporate meets."
  },
  {
    question: "Do you allow outside caterers and decorators?",
    answer: "Yes, we value your customization preference. While we have a curated panel of Bharuch's finest decorators and luxury catering teams, hosts are welcome to hire their own licensed external vendors. We coordinate directly with them to ensure a seamless setup."
  },
  {
    question: "Is there backup electricity and generator support?",
    answer: "Absolutely. Standard package reservations include high-capacity silent DG generator setups (up to 125 KVA) to ensure 100% uninterrupted power supply for your stage, dynamic lighting, catering areas, and VIP changing suites."
  },
  {
    question: "Is Gayatri Party Plot easily accessible for out-of-town guests?",
    answer: "Yes, our venue is strategically located on the Dahej Bypass Road, Bharuch, right behind Anand Restaurant. Being outside the heavy city traffic zone, out-of-town guests arriving via national highway or local routes can drive in easily with zero traffic congestion."
  },
  {
    question: "What parking facilities do you provide?",
    answer: "We offer an expansive dedicated parking zone inside the premises that can easily accommodate over 300 cars. We can also provide professional valet drivers and parking coordinators to ensure smooth vehicle handoffs."
  }
];

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const featuredReviews = testimonials.slice(0, 3); // Grab 3 reviews
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const stats = [
    { label: "Grand Events Hosted", value: "500+", suffix: "" },
    { label: "Happy Guests Served", value: "200k", suffix: "+" },
    { label: "Manicured Green Lawn", value: "50,000", suffix: " sq ft" },
    { label: "Years of Experience", value: "10+", suffix: "" }
  ];

  const timelineSteps = [
    {
      step: "01",
      title: "Private Consultation",
      desc: "Meet our elite venue managers to discuss date availability, custom guest seating layouts, and vendor parameters."
    },
    {
      step: "02",
      title: "Venue Booking",
      desc: "Lock in your dates. We provide precise venue CAD layout charts and connect you with our panel decorators and caterers."
    },
    {
      step: "03",
      title: "Custom Staging & Decor",
      desc: "Design the majestic entrance gate, fairy light setups, and modular stage styling tailored to your wedding theme."
    },
    {
      step: "04",
      title: "Royal Execution",
      desc: "Our on-site venue coordinator coordinates housekeeping, valet, power, and stage security, ensuring a flawless big day."
    }
  ];

  return (
    <div className="relative font-sans bg-luxury-cream">
      {/* 1. Cinematic Hero Section */}
      <Hero />

      {/* 2. Welcome & About brief section */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="lg:col-span-6 space-y-6"
            >
              <motion.div variants={itemVariants} className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-gold-500"></span>
                <span className="font-serif text-gold-500 uppercase tracking-widest text-[10px] sm:text-xs font-bold">
                  About Gayatri Wedding Venue
                </span>
              </motion.div>
              <motion.h2
                variants={itemVariants}
                className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-black tracking-wide leading-tight"
              >
                Where Luxury Meets Majestic <br />
                <span className="text-gold-500 italic font-medium font-serif">Celebration lawns</span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm md:text-base text-neutral-600 font-light leading-relaxed tracking-wide"
              >
                Welcome to Gayatri Party Plot, the benchmark for premium destination-style outdoor wedding venues on the Dahej Bypass Road, Bharuch. Nestled in a peaceful, easily accessible bypass corridor, our venue eliminates standard town traffic hassles, providing host families a grand, stress-free location to welcome guests.
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="text-xs sm:text-sm md:text-base text-neutral-600 font-light leading-relaxed tracking-wide"
              >
                Featuring over 50,000 sq ft of lush green manicured lawn, luxurious air-conditioned changing suites, dedicated parking layout for 300+ cars, and catering zones, we are fully optimized for royal weddings, grand receptions, and milestone anniversaries.
              </motion.p>
              <motion.div variants={itemVariants} className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="px-8 py-3.5 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white transition-all duration-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full"
                >
                  Explore Venue Details
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column Parallax Visuals */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 relative h-[380px] sm:h-[480px]"
            >
              <div className="absolute inset-0 border border-gold-500/10 translate-x-4 translate-y-4" />
              <div
                className="absolute inset-0 bg-cover bg-center shadow-2xl rounded-lg"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop')`,
                }}
              />
              <div 
                className="absolute -bottom-8 -left-8 w-2/5 aspect-[4/5] bg-cover bg-center shadow-2xl border-4 border-white rounded hidden sm:block"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=400&auto=format&fit=crop')`,
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Venue Achievements / Stats Section */}
      <section className="py-20 sm:py-24 bg-luxury-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 select-none pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop')` }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center space-y-2"
              >
                <div className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-gold-400">
                  {stat.value}
                  <span className="text-white">{stat.suffix}</span>
                </div>
                <div className="text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-widest text-neutral-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Services Section */}
      <section className="py-24 sm:py-32 bg-white border-y border-gold-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-bold">
              Our Signatures
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-black mt-2 tracking-wide">
              Featured Event Formats
            </h2>
            <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-4" />
            <p className="text-xs sm:text-sm text-neutral-500 font-light mt-4 leading-relaxed tracking-wider">
              From majestic wedding banquets to elite corporate meets on the Dahej Bypass corridor, we curate every detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group bg-luxury-cream border border-gold-100/30 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover-gold-glow flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors duration-300 z-10" />
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${service.imageUrl}')` }}
                  />
                </div>
                
                {/* Details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-luxury-black group-hover:text-gold-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light line-clamp-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-gold-100/40 flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                      Capacity: {service.capacity.split(" ")[2]} Guests
                    </span>
                    <Link
                      href={`/services#${service.id}`}
                      className="text-[10px] font-bold text-gold-500 hover:text-gold-600 uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      Learn More &rarr;
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-luxury-black hover:text-gold-500 transition-colors"
            >
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Luxury Event Process Timeline Section */}
      <section className="py-24 sm:py-32 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-bold">
              Our Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-black mt-2 tracking-wide">
              The Path to a Flawless Event
            </h2>
            <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-4" />
          </div>

          {/* Timeline Process Line */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mt-12">
            {/* Connecting line on desktop */}
            <div className="absolute top-1/2 left-[12%] right-[12%] h-[1.5px] bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 hidden md:block" />

            {timelineSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white border border-gold-100/30 p-6 sm:p-8 rounded-xl relative z-10 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow"
              >
                {/* Step Circle Badge */}
                <div className="w-12 h-12 rounded-full bg-gold-500 text-white font-serif text-lg font-bold flex items-center justify-center border-4 border-white shadow-md">
                  {step.step}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-luxury-black">
                  {step.title}
                </h3>
                <p className="text-xs text-neutral-500 font-light leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Verified Google Reviews Section */}
      <section className="py-24 sm:py-32 bg-white border-t border-gold-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-bold">
              Google Reviews
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-black mt-2">
              Kind Words From Hosts
            </h2>
            <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-4" />
            <p className="text-xs sm:text-sm text-neutral-500 font-light mt-4 tracking-wider">
              ⭐ 4.9 out of 5 based on 320 Google Reviews of Gayatri Party Plot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-luxury-cream border border-gold-100/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative shadow-sm hover-gold-glow"
              >
                <div className="space-y-4">
                  {/* Rating Stars & Verified Tag */}
                  <div className="flex justify-between items-center">
                    <div className="flex gap-1 text-gold-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[9px] font-sans font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle size={10} />
                      <span>Verified Host</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light italic leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-gold-100/30">
                  <div
                    className="w-10 h-10 rounded-full bg-cover bg-center shrink-0 border border-gold-500/20"
                    style={{ backgroundImage: `url('${review.imageUrl}')` }}
                  />
                  <div>
                    <h4 className="font-serif font-bold text-xs sm:text-sm text-luxury-black">
                      {review.name}
                    </h4>
                    <p className="text-[9px] text-neutral-400 font-sans tracking-wide">
                      {review.event} &bull; {review.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gold-500 hover:text-gold-600 transition-colors"
            >
              Read All Guest Testimonials &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Collapsible FAQ Section */}
      <section className="py-24 sm:py-32 bg-luxury-cream border-t border-gold-100/40">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-xs font-bold flex items-center justify-center gap-2">
              <HelpCircle size={14} />
              <span>Common Questions</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black mt-2">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-[1px] bg-gold-500 mx-auto mt-4" />
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-gold-100/30 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex justify-between items-center p-5 text-left font-serif text-sm sm:text-base font-bold text-neutral-800 hover:text-gold-500 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-gold-500 shrink-0 ml-4"
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="p-5 pt-0 border-t border-neutral-50/50 text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Call to Action Reservation Banner */}
      <section className="relative py-24 sm:py-32 bg-luxury-black text-white text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 select-none pointer-events-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1505232458627-5671a58a7040?q=80&w=1200&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <span className="font-serif text-gold-400 text-xs sm:text-sm tracking-[0.35em] uppercase font-bold">
            Reserve Your Date
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-wide leading-tight">
            Design Your Royal Event
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto font-light leading-relaxed tracking-wider">
            Booking slots for premium wedding seasons fill rapidly. Contact Gayatri Party Plot on Dahej Bypass Road today, and let us help you arrange a private walkthrough tour of our venue.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-white text-[11px] font-bold uppercase tracking-widest rounded-full border border-white/25 hover:border-white transition-colors cursor-pointer"
            >
              <Phone size={14} className="text-gold-400" />
              <span>Call +91 98765 43210</span>
            </a>
            <Link
              href="/contact?visit=true"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white text-[11px] font-bold uppercase tracking-widest rounded-full transition-colors shadow-lg shadow-gold-500/20"
            >
              <Calendar size={14} />
              <span>Book Site Visit</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Google Maps Location Section */}
      <section className="py-24 bg-luxury-cream border-t border-gold-100/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-gold-500"></span>
                <span className="font-serif text-gold-500 uppercase tracking-widest text-[10px] font-bold">
                  Location Map
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-black tracking-wide leading-tight">
                Visit Gayatri Party Plot
              </h2>
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Bh. Anand restaurant, near Mipco chokadi, Dahej Bypass Rd, Bharuch, Gujarat 392015
                  </p>
                </div>
                <p className="text-xs text-neutral-500 font-light leading-relaxed">
                  Located near the industrial hub coordinates of Bharuch, our party plot offers a strategic, zero-traffic-hassle entry point along the Dahej highway, making it convenient for guests arriving from Vadodara, Surat, or local Bharuch zones.
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Gayatri+Party+Plot+Dahej+Bypass+Road+Bharuch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gold-600 hover:text-gold-700 underline"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>

            {/* Google Map iframe */}
            <div className="lg:col-span-7 bg-white p-3 border border-gold-100 rounded-xl shadow-xl h-[360px] sm:h-[420px] w-full overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.8821950005703!2d72.96918809999999!3d21.6880004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc08560000001%3A0xe54d8960ea77ff43!2sGayatri%20Party%20Plot!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-lg"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
