export const BRAND = {
  name: "Kaamil Interior Decor",
  workshop: "Kaamil Workshop",
  tagline: "Architectural Aluminium & Bespoke Interior Craftsmanship",
  phone: "063 6029456",
  whatsapp: "2526636029456",
  email: "hello@kaamildecor.com",
  location: "Hargeisa",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Portfolio" },
  { href: "/#services", label: "Services" },
  { href: "/#workshop", label: "Workshop" },
  { href: "/dashboard", label: "Client Portal" },
] as const;

export const GALLERY_CATEGORIES = [
  { slug: "all", label: "All Work" },
  { slug: "windows", label: "Windows" },
  { slug: "partitions", label: "Sliding Partitions" },
  { slug: "doors", label: "Doors" },
  { slug: "furniture", label: "Custom Furniture" },
] as const;

export type CategorySlug = (typeof GALLERY_CATEGORIES)[number]["slug"];
