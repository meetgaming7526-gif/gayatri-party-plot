"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2, User, Phone, Mail, Calendar, Users, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "wedding",
    guests: "",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form
      setFormState({
        name: "",
        email: "",
        phone: "",
        eventType: "wedding",
        guests: "",
        date: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="bg-white border border-gold-500/10 rounded-2xl shadow-[0_20px_50px_rgba(12,11,10,0.04)] p-6 sm:p-10 relative overflow-hidden">
      {/* Decorative Gold Top Trim */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

      {isSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full bg-gold-50 flex items-center justify-center mb-6 text-gold-500">
            <CheckCircle2 size={36} />
          </div>
          <h3 className="font-serif text-2xl text-luxury-black font-bold tracking-wide mb-2">
            Inquiry Received
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed mb-8">
            Thank you for choosing Gayatri Party Plot. A luxury planner from our management team will reach out to you within the next 24 hours to schedule your private tour and review dates.
          </p>
          <button
            onClick={() => setIsSuccess(false)}
            className="text-[10px] font-bold uppercase tracking-widest text-gold-600 hover:text-gold-700 underline"
          >
            Submit Another Inquiry
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-center md:text-left mb-6">
            <span className="font-serif text-gold-500 uppercase tracking-widest text-[10px] font-bold">
              Secure Your Date
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-luxury-black font-bold tracking-wide mt-1">
              Private Booking Inquiry
            </h3>
            <p className="text-xs text-neutral-500 mt-1 font-light leading-relaxed">
              Plan your grand event at Gayatri Party Plot. Share your details below.
            </p>
          </div>

          <div className="space-y-5">
            {/* Input Row 1: Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="name" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <User size={10} className="text-gold-500" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="e.g. Rohan Patel"
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="phone" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <Phone size={10} className="text-gold-500" />
                  <span>Phone Number *</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                />
              </div>
            </div>

            {/* Input Row 2: Email & Event Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="email" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <Mail size={10} className="text-gold-500" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="e.g. rohan@example.com"
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="eventType" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <Calendar size={10} className="text-gold-500" />
                  <span>Event Category</span>
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formState.eventType}
                  onChange={handleChange}
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                >
                  <option value="wedding">Royal Wedding</option>
                  <option value="reception">Grand Reception</option>
                  <option value="engagement">Luxury Engagement</option>
                  <option value="birthday">Birthday / Anniversary</option>
                  <option value="corporate">Corporate Gala Night</option>
                  <option value="other">Other Celebration</option>
                </select>
              </div>
            </div>

            {/* Input Row 3: Guests & Event Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="guests" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <Users size={10} className="text-gold-500" />
                  <span>Expected Guests *</span>
                </label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  required
                  min="50"
                  value={formState.guests}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                />
              </div>

              <div className="flex flex-col space-y-1.5">
                <label htmlFor="date" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                  <Calendar size={10} className="text-gold-500" />
                  <span>Event Date *</span>
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formState.date}
                  onChange={handleChange}
                  className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all font-sans"
                />
              </div>
            </div>

            {/* Message Area */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="message" className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                <MessageSquare size={10} className="text-gold-500" />
                <span>Special Requirements</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formState.message}
                onChange={handleChange}
                placeholder="Let us know about stage design requirements, catering space needs, theme visualisations..."
                className="w-full text-xs sm:text-sm py-3 px-4 rounded-lg border border-neutral-200 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 bg-neutral-50/20 transition-all resize-none font-sans leading-relaxed"
              />
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gold-500 hover:bg-gold-600 disabled:bg-gold-300 text-white font-bold text-[10px] sm:text-xs uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-2.5 shadow-lg shadow-gold-500/10 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Submitting Request...</span>
              </>
            ) : (
              <>
                <Send size={14} />
                <span>Secure Booking Consultation</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
