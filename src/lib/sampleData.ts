import type { ProjectGalleryItem, Product } from "./types";

/**
 * Fallback content shown when Supabase is not yet configured, so the site
 * renders a complete experience out of the box. Once Supabase is connected,
 * live rows from `project_gallery` / `products` take precedence.
 */
export const SAMPLE_GALLERY: ProjectGalleryItem[] = [
  {
    id: "s1",
    title: "Panoramic Aluminium Glazing",
    category: "windows",
    image_url:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    location: "Private Residence",
    sort_order: 1,
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "s2",
    title: "Frameless Sliding Partition",
    category: "partitions",
    image_url:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    location: "Executive Office",
    sort_order: 2,
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "s3",
    title: "Bespoke Pivot Entrance Door",
    category: "doors",
    image_url:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    location: "Villa Project",
    sort_order: 3,
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "s4",
    title: "Handcrafted Walnut Console",
    category: "furniture",
    image_url:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    location: "Living Space",
    sort_order: 4,
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "s5",
    title: "Thermal-Break Curtain Wall",
    category: "windows",
    image_url:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    location: "Commercial Facade",
    sort_order: 5,
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "s6",
    title: "Minimalist Room Divider",
    category: "partitions",
    image_url:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80",
    location: "Boutique Hotel",
    sort_order: 6,
    is_published: true,
    created_at: "2025-01-01",
  },
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Signature Aluminium Window System",
    description:
      "Precision-engineered thermal-break profiles with concealed hardware.",
    category: "windows",
    price_from: 450,
    image_url:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    is_published: true,
    created_at: "2025-01-01",
  },
  {
    id: "p2",
    title: "Bespoke Furniture Commission",
    description: "Made-to-measure joinery tailored to your interior.",
    category: "furniture",
    price_from: 800,
    image_url:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    is_published: true,
    created_at: "2025-01-01",
  },
];
