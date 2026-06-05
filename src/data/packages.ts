export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  priceType: string;
  description: string;
  features: string[];
  popular: boolean;
  idealFor: string;
}

export const packages: PackageItem[] = [
  {
    id: "royal-gold",
    name: "Royal Gold Wedding Package",
    tagline: "The Ultimate Premium Wedding Experience",
    priceType: "Premium Luxury",
    description: "Our signature package offers everything you need to create a grand, royal, and completely stress-free wedding celebration with the finest decor and staging.",
    features: [
      "Exclusive access to the full 50,000+ sq. ft. lawn",
      "Grand entry gateway decoration with fresh premium florals & LED wash lights",
      "Massive customized royal stage design (up to 70ft width) with custom backdrop",
      "Luxurious lounge seating for VVIPs + Premium banquet seating for 1000+ guests",
      "Elegant pathways lined with cold pyro fixtures and floral pillars",
      "2 Luxurious, fully air-conditioned Bride & Groom suites with personal attendants",
      "High-end ambient lighting, architectural lighting, and focus lights",
      "Professional valet service for up to 300 cars with safety drivers",
      "Full DG set power backup (up to 125 KVA) and basic housekeeping staff"
    ],
    popular: true,
    idealFor: "Grand Royal Weddings & Extravagant Celebrations"
  },
  {
    id: "champagne-elegance",
    name: "Champagne Elegance Reception Package",
    tagline: "Sophisticated Glamour & Grandeur",
    priceType: "Elite Luxury",
    description: "Designed for spectacular evening receptions and ring ceremonies, featuring advanced dynamic lighting, lounge sections, and red carpet welcoming.",
    features: [
      "Exclusive access to the full lawn",
      "Red-carpet VIP entrance walkway with elegant light tunnels",
      "Sophisticated modern stage design (geometric/floral fusion) with high-end furniture",
      "Cluster seating (round tables with luxury linen) and cocktail high tables",
      "Dynamic moving head lights, fairy light grids, and ambient color washing",
      "1 Air-conditioned VIP green room with full amenities",
      "Dedicated food court styling with customized counters and gold theme details",
      "Standard security personnel & parking coordinators"
    ],
    popular: false,
    idealFor: "Wedding Receptions, Grand Engagements & Annual Galas"
  },
  {
    id: "classic-heritage",
    name: "Classic Heritage Package",
    tagline: "Timeless Elegance for Intimate Events",
    priceType: "Standard Luxury",
    description: "Perfect for mid-sized family celebrations, engagements, or cultural events looking for a touch of class without full royal styling.",
    features: [
      "Access to optimized layout spacing/partition options",
      "Traditional floral entry arches and beautiful background draping",
      "Elegant stage platform with premium decorative sofa set",
      "Comfortable guest seating (up to 500 chairs with luxury covers)",
      "General lawn illumination and stage focus lights",
      "1 Air-conditioned changing suite for hosts",
      "Basic sound infrastructure for background music & microphone"
    ],
    popular: false,
    idealFor: "Engagements, Milestone Birthdays, Baby Showers & Sangeet"
  },
  {
    id: "custom-bespoke",
    name: "Bespoke Venue Experience",
    tagline: "Tailored to Your Exact Specifications",
    priceType: "Flexible / Rental",
    description: "A flexible rental-focused package where you bring your preferred wedding planners, caterers, and decorators, or select from our curated vendor panel.",
    features: [
      "Lawn venue hire only (custom hours/days)",
      "Access to modern kitchen area, water supply, and basic electricity",
      "Use of bride & groom changing suites (air-conditioned)",
      "Dedicated venue manager to coordinate external vendors",
      "Basic cleaning and security setup post-event",
      "Option to choose from our vetted panel of luxury caterers and decorators"
    ],
    popular: false,
    idealFor: "Custom-themed events, corporate exhibitions, and unique designs"
  }
];
