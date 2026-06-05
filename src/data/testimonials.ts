export interface Testimonial {
  id: string;
  name: string;
  role: string;
  couple: string;
  event: string;
  date: string;
  quote: string;
  rating: number;
  imageUrl: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "review-1",
    name: "Rohan & Priyanshi Patel",
    role: "Bride & Groom",
    couple: "Rohan & Priyanshi",
    event: "Royal Wedding",
    date: "December 2025",
    quote: "Gayatri Party Plot made our wedding look straight out of a movie! The scale of the lawn, the beautiful entrance path, and the luxury bride suites were absolutely top-notch. Our 2,500+ guests were blown away by the arrangements and the spaciousness of the venue.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "review-2",
    name: "Dr. Anish Shah",
    role: "Father of the Bride",
    couple: "Daughter's Wedding",
    event: "Grand Reception",
    date: "January 2026",
    quote: "As a parent, you want everything to be perfect. The management team at Gayatri was incredibly supportive. Their parking layout, valet coordination, and huge catering area made executing a wedding for 3,000 guests seamless. Highly recommended for premium events in Bharuch/Dahej!",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "review-3",
    name: "Meera & Yashvardhan",
    role: "Bride & Groom",
    couple: "Meera & Yash",
    event: "Ring Ceremony & Sangeet",
    date: "November 2025",
    quote: "We hosted our Sangeet night here and the lighting arrangements were spectacular. The team transformed the lawn into a sparkling dreamland. The acoustics were perfect for the dance performances, and our guests loved the lounge-style seating.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "review-4",
    name: "Rajesh Mehta",
    role: "VP Operations, Torrent Power",
    couple: "Corporate Gala Night",
    event: "Annual Day & VIP Dinner",
    date: "February 2026",
    quote: "We choose Gayatri Party Plot for our annual corporate meet and award ceremony. The staging capacity and executive hospitality are unmatched. It was easy to accommodate our corporate identity installations and host a sit-down VIP dinner.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
  }
];
