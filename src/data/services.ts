export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  features: string[];
  capacity: string;
}

export const services: Service[] = [
  {
    id: "weddings",
    title: "Royal Weddings",
    slug: "weddings",
    description: "Turn your dream wedding into a royal affair with our grand lawn, breathtaking entry walkways, and custom stage decors.",
    longDescription: "At Gayatri Party Plot, we understand that your wedding is a once-in-a-lifetime event. Our expansive lush green lawn offers the perfect canvas to design a grand royal wedding. From massive stages to majestic entrance arches, we provide an opulent setting that accommodates thousands of guests comfortably. Our dedicated team works closely with premium decorator partners to bring your vision of a fairytale wedding to life.",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Expansive 50,000+ sq. ft. manicured green lawn",
      "Stunning royal entry pathway with dramatic lighting options",
      "Customizable elevated stage setups (up to 80ft wide)",
      "Premium bride & groom suite with luxury amenities",
      "Dedicated high-capacity catering and food preparation zones",
      "Valet parking assistance for 300+ vehicles"
    ],
    capacity: "1,000 to 5,000 guests"
  },
  {
    id: "receptions",
    title: "Grand Receptions",
    slug: "receptions",
    description: "Celebrate your first union with spectacular ambient lighting, premium seating arrangements, and elegant dining setups.",
    longDescription: "Host an unforgettable wedding reception under a canopy of stars. Gayatri Party Plot provides a spectacular venue that shines bright with custom lighting installations, from romantic fairy lights to grand chandeliers. With flexible layouts for round-table banquets or floating crowds, we ensure your guests experience the peak of luxury, hospitality, and comfort.",
    imageUrl: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Stunning ambient lighting packages including fairy lights and spot highlights",
      "Sophisticated banquet, lounge, or traditional seating arrangements",
      "State-of-the-art acoustics and sound setup capability",
      "Spacious dance floors and entertainment staging",
      "Elegant welcome setups and photobooth backdrops"
    ],
    capacity: "1,000 to 4,500 guests"
  },
  {
    id: "engagements",
    title: "Luxury Engagements",
    slug: "engagements",
    description: "Celebrate your ring ceremony in an intimate yet lavish environment with elegant floral backdrops and rich setups.",
    longDescription: "An engagement marks the beautiful beginning of a lifetime journey. We help you celebrate this milestone with class and sophistication. Whether you prefer an intimate gathering of close family or a lavish ring ceremony, our lawn can be partitioned or arranged to create the perfect cozy yet luxurious atmosphere.",
    imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Custom floral backdrops and ring ceremony stages",
      "Intimate seating layouts (cluster, theatre, or cabana style)",
      "Pre-function welcoming mocktail bars",
      "Perfect photo-op corners designed by expert decorators",
      "Luxurious changing rooms for the couple"
    ],
    capacity: "300 to 1,500 guests"
  },
  {
    id: "birthday-parties",
    title: "Milestone Birthdays & Anniversaries",
    slug: "birthday-parties",
    description: "Host vibrant, theme-based celebrations for your milestones with custom themes, sound systems, and fun elements.",
    longDescription: "Make milestone birthdays, silver/golden anniversaries, or baby showers extraordinary. We specialize in transforming our venue to match any theme you desire. With customized setups, entertainment spaces, kids play areas, and delicious catering arrangements, your celebrations will be filled with joy, laughter, and premium luxury.",
    imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Creative theme designs (Vintage, Royal, Boho, Carnival, etc.)",
      "Integrated kids entertainment zones and stage structures",
      "High-fidelity sound setups for live music or DJs",
      "Vibrant lighting and custom balloon/floral installations",
      "Flexible food counter arrangements"
    ],
    capacity: "200 to 1,200 guests"
  },
  {
    id: "corporate-events",
    title: "Vip Corporate Events",
    slug: "corporate-events",
    description: "Impress partners and team members with sophisticated layouts for conferences, annual galas, and VIP dining.",
    longDescription: "Elevate your corporate brand by hosting your annual day, product launch, award ceremony, or corporate gala at Gayatri Party Plot. We provide a highly professional, upscale setting with excellent staging, audio-visual readiness, and premium dining options. Impress your stakeholders with our hospitality, vast open space, and premium corporate setups.",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    features: [
      "Professional stage setups for keynotes, panels, or presentations",
      "High-speed Wi-Fi access zones and AV technician support",
      "Premium dining layouts including sit-down silver service or high-end buffets",
      "Ample space for brand installations and product showcases",
      "VIP lounge spaces for executive meetings"
    ],
    capacity: "500 to 3,000 guests"
  }
];
