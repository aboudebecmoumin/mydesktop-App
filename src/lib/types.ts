export const categories = [
  "windows",
  "sliding-partitions",
  "doors",
  "custom-furniture",
] as const;

export type Category = (typeof categories)[number];

export const categoryLabels: Record<Category, string> = {
  windows: "Windows",
  "sliding-partitions": "Sliding Partitions",
  doors: "Doors",
  "custom-furniture": "Custom Furniture",
};

export type Role = "client" | "admin";

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: Role;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  summary: string;
  description: string;
  price_from: number | null;
  currency: string;
  lead_time_weeks: number | null;
  image_url: string;
  materials: string[];
  is_published: boolean;
};

export type GalleryProject = {
  id: string;
  title: string;
  category: Category;
  location: string | null;
  year: number | null;
  description: string | null;
  image_url: string;
  sort_order: number;
  is_published: boolean;
};

export type InquiryKind = "quote" | "consultation" | "chatbot";
export type InquiryStatus = "new" | "contacted" | "scheduled" | "won" | "lost";

export type LeadInquiry = {
  id: string;
  created_at: string;
  kind: InquiryKind;
  status: InquiryStatus;
  full_name: string;
  phone: string;
  location: string | null;
  message: string | null;
  language: "en" | "so" | null;
  product_id: string | null;
  project_id: string | null;
  user_id: string | null;
};

export type OrderStatus =
  "quoted" | "confirmed" | "in_fabrication" | "installing" | "completed";

export type Order = {
  id: string;
  reference: string;
  created_at: string;
  status: OrderStatus;
  total_amount: number;
  currency: string;
  balance_due: number;
  items: { name: string; quantity: number; amount: number }[];
};

export type SavedDesign = {
  id: string;
  created_at: string;
  title: string;
  notes: string | null;
  product_id: string | null;
  image_url: string | null;
};
