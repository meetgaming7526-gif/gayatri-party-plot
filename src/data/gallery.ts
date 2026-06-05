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
    title: "Gayatri Party Plot",
    category: "weddings",
    description: "Wedding celebration at Gayatri Party Plot",
    imageUrl: "/images/gallery/WhatsApp Image 2026-06-05 at 4.51.10 PM (1).jpeg",
    width: 800,
    height: 1200,
  },
  {
    id: "gal-2",
    title: "Gayatri Party Plot",
    category: "receptions",
    description: "Reception event at Gayatri Party Plot",
    imageUrl: "/images/gallery/WhatsApp Image 2026-06-05 at 4.51.10 PM (4).jpeg",
    width: 800,
    height: 533,
  },
  {
    id: "gal-3",
    title: "Gayatri Party Plot",
    category: "decorations",
    description: "Venue decoration at Gayatri Party Plot",
    imageUrl: "/images/gallery/WhatsApp Image 2026-06-05 at 4.51.11 PM (3).jpeg",
    width: 800,
    height: 600,
  },
  {
    id: "gal-4",
    title: "Gayatri Party Plot",
    category: "lighting",
    description: "Night lighting at Gayatri Party Plot",
    imageUrl: "/images/gallery/WhatsApp Image 2026-06-05 at 4.51.11 PM (7).jpeg",
    width: 800,
    height: 1066,
  },
];