export interface GalleryItem {
  id: string;
  title: string;
  category: "weddings" | "receptions" | "decorations" | "lighting" | "catering";
  description: string;
  imageUrl: string;
  width: number;
  height: number;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Grand Mandap Setup",
    category: "weddings",
    description: "An elegant outdoor floral mandap design under warm sunset hues.",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1200
  },
  {
    id: "gal-2",
    title: "Reception Dining Banquet",
    category: "receptions",
    description: "Luxury round table seating arrangements with champagne linen and candles.",
    imageUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 533
  },
  {
    id: "gal-3",
    title: "Royal Stage Backdrop",
    category: "decorations",
    description: "Intricately designed floral wall backdrop with golden throne chairs.",
    imageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 600
  },
  {
    id: "gal-4",
    title: "Pathway Light Tunnel",
    category: "lighting",
    description: "A spectacular fairy-light tunnel welcoming guests into the venue.",
    imageUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1066
  },
  {
    id: "gal-5",
    title: "Gourmet Catering Display",
    category: "catering",
    description: "A premium dessert counter layout featuring bespoke sweet delicacies.",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 533
  },
  {
    id: "gal-6",
    title: "Bride & Groom Royal Walkway",
    category: "weddings",
    description: "The scenic main walkway surrounded by sparklers and cheering guests.",
    imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1200
  },
  {
    id: "gal-7",
    title: "Elegant Table Centerpieces",
    category: "decorations",
    description: "Ornate gold stands with white roses and floating candles.",
    imageUrl: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1000
  },
  {
    id: "gal-8",
    title: "Nighttime Lawn Illumination",
    category: "lighting",
    description: "An aerial view of the venue glowing under premium floodlights and spot colors.",
    imageUrl: "https://images.unsplash.com/photo-1505232458627-5671a58a7040?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 533
  },
  {
    id: "gal-9",
    title: "Luxury Lounge Seating",
    category: "decorations",
    description: "Comfortable cabana style arrangements for guest relaxation.",
    imageUrl: "https://images.unsplash.com/photo-1541123437800-1bb1317babca?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 600
  },
  {
    id: "gal-10",
    title: "Traditional Welcoming Rites",
    category: "weddings",
    description: "Beautiful traditional flower petals and brass accents at the registration desk.",
    imageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 1200
  },
  {
    id: "gal-11",
    title: "Sparkling Fireworks Display",
    category: "lighting",
    description: "Cold pyro and vertical sparklers illuminating the stage during the ring exchange.",
    imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 533
  },
  {
    id: "gal-12",
    title: "Deluxe Live Cooking Station",
    category: "catering",
    description: "Professional chefs preparing hot appetizers live for guests.",
    imageUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop",
    width: 800,
    height: 533
  }
];
