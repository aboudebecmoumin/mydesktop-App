import type {
  GalleryProject,
  LeadInquiry,
  Order,
  Product,
  SavedDesign,
} from "./types";

export const demoProducts: Product[] = [
  {
    id: "prd-thermal-pivot",
    slug: "thermal-pivot-window-system",
    name: "Thermal Pivot Window System",
    category: "windows",
    summary:
      "Slim-sightline aluminium frames with thermal breaks, engineered for coastal glare and heat.",
    description:
      "A 68mm thermally broken profile with concealed hardware and a 42mm double-glazed unit. Powder-coated in champagne bronze or matte graphite, each frame is cut, welded and dressed in our own workshop so tolerances stay within a millimetre across the elevation.",
    price_from: 480,
    currency: "USD",
    lead_time_weeks: 4,
    image_url: "/art/window-1.svg",
    materials: [
      "Thermally broken aluminium",
      "Low-E double glazing",
      "Marine-grade gaskets",
    ],
    is_published: true,
  },
  {
    id: "prd-atelier-sliding",
    slug: "atelier-sliding-partition",
    name: "Atelier Sliding Partition",
    category: "sliding-partitions",
    summary:
      "Floor-to-ceiling glazed partitions on a whisper-quiet suspended track.",
    description:
      "Designed for open-plan residences that still need quiet rooms. Panels run on a top-hung stainless track with soft-close dampers, framed in fine 20mm aluminium mullions and finished with reeded, bronze or clear glazing.",
    price_from: 1250,
    currency: "USD",
    lead_time_weeks: 6,
    image_url: "/art/partition-1.svg",
    materials: ["Anodised aluminium", "Reeded glass", "Soft-close track"],
    is_published: true,
  },
  {
    id: "prd-monolith-pivot-door",
    slug: "monolith-pivot-entrance-door",
    name: "Monolith Pivot Entrance Door",
    category: "doors",
    summary:
      "A 1.2m wide pivot entrance with a seamless face and concealed floor spring.",
    description:
      "The arrival moment of the house. A rigid aluminium core is clad in brushed panels with no visible fixings, balanced on a concealed floor spring so a 180kg leaf opens with one hand.",
    price_from: 2100,
    currency: "USD",
    lead_time_weeks: 7,
    image_url: "/art/door-1.svg",
    materials: [
      "Brushed aluminium cladding",
      "Concealed floor spring",
      "Multipoint lock",
    ],
    is_published: true,
  },
  {
    id: "prd-serein-credenza",
    slug: "serein-credenza",
    name: "Serein Credenza",
    category: "custom-furniture",
    summary:
      "Bespoke credenza in fluted oak with a hand-patinated aluminium base.",
    description:
      "Made to your dimensions. Fluted solid oak doors on push-latch hinges over a slender patinated aluminium plinth, with a wire-managed interior for media or service.",
    price_from: 1650,
    currency: "USD",
    lead_time_weeks: 8,
    image_url: "/art/furniture-1.svg",
    materials: [
      "Solid fluted oak",
      "Patinated aluminium",
      "Push-latch hardware",
    ],
    is_published: true,
  },
  {
    id: "prd-veranda-stacking",
    slug: "veranda-stacking-doors",
    name: "Veranda Stacking Doors",
    category: "doors",
    summary:
      "Four-leaf stacking system that opens a living room fully to the terrace.",
    description:
      "A flush-threshold stacking system with stainless rollers rated for daily use, allowing a six-metre opening to disappear into a single pocket.",
    price_from: 3400,
    currency: "USD",
    lead_time_weeks: 9,
    image_url: "/art/door-3.svg",
    materials: ["Aluminium", "Flush stainless threshold", "Tempered glazing"],
    is_published: true,
  },
  {
    id: "prd-lumen-screen",
    slug: "lumen-office-screen",
    name: "Lumen Office Screen",
    category: "sliding-partitions",
    summary:
      "Acoustic office glazing with integrated blinds and champagne trims.",
    description:
      "Double-glazed acoustic screens with cavity blinds, dry-jointed for a silicone-free look and specified to 38dB reduction for boardrooms.",
    price_from: 980,
    currency: "USD",
    lead_time_weeks: 5,
    image_url: "/art/partition-3.svg",
    materials: [
      "Acoustic double glazing",
      "Cavity blinds",
      "Champagne anodising",
    ],
    is_published: true,
  },
];

export const demoProjects: GalleryProject[] = [
  {
    id: "prj-jigjiga-residence",
    title: "Jigjiga-Yar Residence",
    category: "windows",
    location: "Hargeisa",
    year: 2025,
    description:
      "Forty-two thermally broken window sets across a three-storey private residence, finished in champagne bronze.",
    image_url: "/art/window-2.svg",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "prj-maqam-offices",
    title: "Maqam Offices",
    category: "sliding-partitions",
    location: "Hargeisa",
    year: 2025,
    description:
      "Acoustic glazed partitions and a reeded-glass boardroom enclosure for a financial practice.",
    image_url: "/art/partition-2.svg",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "prj-daallo-villa",
    title: "Daallo Villa Entrance",
    category: "doors",
    location: "Berbera",
    year: 2024,
    description:
      "A 1.4m monolith pivot door in brushed aluminium with concealed lighting reveal.",
    image_url: "/art/door-2.svg",
    sort_order: 3,
    is_published: true,
  },
  {
    id: "prj-hodan-apartments",
    title: "Hodan Apartments Joinery",
    category: "custom-furniture",
    location: "Hargeisa",
    year: 2024,
    description:
      "Bespoke wardrobes, vanities and credenzas for twelve serviced apartments.",
    image_url: "/art/furniture-2.svg",
    sort_order: 4,
    is_published: true,
  },
  {
    id: "prj-shaacir-penthouse",
    title: "Shaacir Penthouse Glazing",
    category: "windows",
    location: "Hargeisa",
    year: 2024,
    description:
      "Corner-formed structural glazing with a 5.6m uninterrupted view line.",
    image_url: "/art/window-3.svg",
    sort_order: 5,
    is_published: true,
  },
  {
    id: "prj-xero-clinic",
    title: "Xero Clinic Partitions",
    category: "sliding-partitions",
    location: "Borama",
    year: 2023,
    description:
      "Hygienic sliding partitions with flush tracks for a private consultation wing.",
    image_url: "/art/partition-4.svg",
    sort_order: 6,
    is_published: true,
  },
  {
    id: "prj-guriga-suite",
    title: "Guriga Master Suite",
    category: "custom-furniture",
    location: "Hargeisa",
    year: 2023,
    description:
      "Fluted oak headboard wall, floating vanity and integrated aluminium lighting reveal.",
    image_url: "/art/furniture-3.svg",
    sort_order: 7,
    is_published: true,
  },
  {
    id: "prj-suuq-gallery",
    title: "Suuq Gallery Doors",
    category: "doors",
    location: "Hargeisa",
    year: 2023,
    description:
      "Six-metre stacking doors opening a retail gallery onto the courtyard.",
    image_url: "/art/door-4.svg",
    sort_order: 8,
    is_published: true,
  },
];

export const demoInquiries: LeadInquiry[] = [
  {
    id: "inq-1001",
    created_at: "2026-07-24T09:12:00.000Z",
    kind: "consultation",
    status: "new",
    full_name: "Amina Yusuf",
    phone: "063 4410021",
    location: "Hargeisa, Jigjiga-Yar",
    message: "New villa — needs windows and a pivot entrance door quoted.",
    language: "so",
    product_id: null,
    project_id: "prj-daallo-villa",
    user_id: null,
  },
  {
    id: "inq-1002",
    created_at: "2026-07-22T14:40:00.000Z",
    kind: "quote",
    status: "contacted",
    full_name: "Mustafe Ali",
    phone: "063 7788112",
    location: "Berbera",
    message: "Atelier sliding partition for a 4.2m living room opening.",
    language: "en",
    product_id: "prd-atelier-sliding",
    project_id: null,
    user_id: null,
  },
  {
    id: "inq-1003",
    created_at: "2026-07-19T07:05:00.000Z",
    kind: "chatbot",
    status: "scheduled",
    full_name: "Hodan Farah",
    phone: "063 2201984",
    location: "Borama",
    message: "Asked about lead times for office partitions; site visit booked.",
    language: "so",
    product_id: "prd-lumen-screen",
    project_id: null,
    user_id: null,
  },
];

export const demoOrders: Order[] = [
  {
    id: "ord-2201",
    reference: "KMD-2201",
    created_at: "2026-06-02T10:00:00.000Z",
    status: "in_fabrication",
    total_amount: 8640,
    currency: "USD",
    balance_due: 3456,
    items: [
      { name: "Thermal Pivot Window System", quantity: 12, amount: 5760 },
      { name: "Monolith Pivot Entrance Door", quantity: 1, amount: 2880 },
    ],
  },
  {
    id: "ord-2154",
    reference: "KMD-2154",
    created_at: "2026-03-18T10:00:00.000Z",
    status: "completed",
    total_amount: 3300,
    currency: "USD",
    balance_due: 0,
    items: [{ name: "Serein Credenza", quantity: 2, amount: 3300 }],
  },
];

export const demoSavedDesigns: SavedDesign[] = [
  {
    id: "sav-01",
    created_at: "2026-07-11T10:00:00.000Z",
    title: "Living room partition — reeded glass",
    notes: "Champagne trim, 4 panels, soft-close.",
    product_id: "prd-atelier-sliding",
    image_url: "/art/partition-1.svg",
  },
  {
    id: "sav-02",
    created_at: "2026-05-28T10:00:00.000Z",
    title: "Terrace stacking doors",
    notes: "Compare flush threshold vs. shallow ramp.",
    product_id: "prd-veranda-stacking",
    image_url: "/art/door-3.svg",
  },
];
