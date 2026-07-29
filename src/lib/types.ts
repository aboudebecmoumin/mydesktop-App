export type ProjectCategory =
  | "windows"
  | "partitions"
  | "doors"
  | "furniture";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: "admin" | "client";
  created_at: string;
}

export interface Product {
  id: string;
  title: string;
  description: string | null;
  category: ProjectCategory;
  price_from: number | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
}

export interface ProjectGalleryItem {
  id: string;
  title: string;
  category: ProjectCategory;
  image_url: string;
  location: string | null;
  sort_order: number;
  is_published: boolean;
  created_at: string;
}

export interface LeadInquiry {
  id: string;
  name: string;
  phone: string | null;
  location: string | null;
  message: string | null;
  source: "quote" | "chatbot" | "consultation";
  status: "new" | "contacted" | "won" | "lost";
  created_at: string;
}

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}
