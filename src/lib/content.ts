/**
 * lib/content.ts
 * Single source of truth for site copy + data. Edit here, not in components.
 * All shapes are explicitly typed — no `any` anywhere.
 *
 * NOTE: Items marked `PLACEHOLDER` are stand-ins for the client to confirm
 * (email, exact street address, hours, customer reviews, prices).
 */

/* ------------------------------------------------------------------ *
 * Business facts (real)
 * ------------------------------------------------------------------ */
export const business = {
  name: "Nate Smith Auto Detailing",
  shortName: "Nate Smith",
  tagline: "Premium auto detailing, ceramic coatings & window tinting",
  city: "Whitinsville, MA",
  addressLine: "Whitinsville, MA, USA", // PLACEHOLDER: confirm exact street address
  hours: "By appointment — book online anytime", // PLACEHOLDER: confirm hours
  phoneDisplay: "(978) 302-5083",
  phoneHref: "tel:+19783025083",
  email: "PLACEHOLDER — add email", // PLACEHOLDER: obfuscated on live site
  bookingUrl: "https://nate-smith-auto-detailing.square.site/",
  description:
    "Premium auto detailing, ceramic coatings, and expert window tinting in Whitinsville, MA.",
  longDescription:
    "We specialize in transforming your vehicle with premium detailing services, top-quality ceramic coatings, and expert window tinting. Our process goes beyond the surface — restoring and protecting your car's interior and exterior to keep it looking brand new. Quality and customer satisfaction come first.",
} as const;

export const social = {
  facebook: "https://facebook.com/natesmithautodetailing",
  instagram: "https://instagram.com/natesmith_autodetailing",
  youtube: "https://youtube.com/@natesmithautodetailing13",
} as const;

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
];

/* ------------------------------------------------------------------ *
 * Services
 * ------------------------------------------------------------------ */
export type ServiceIcon =
  | "car"
  | "seat"
  | "shield"
  | "window"
  | "boat"
  | "buffer"
  | "droplet";

export interface ServiceItem {
  slug: string;
  title: string;
  blurb: string;
  href: string;
  img: string;
  alt: string;
  icon: ServiceIcon;
}

export const services: ServiceItem[] = [
  {
    slug: "interior-detailing",
    title: "Interior Detailing",
    blurb:
      "Deep interior cleaning that restores and protects your cabin — seats, carpets, trim, and more.",
    href: "/pricing#detailing",
    img: "/img/service-interior.svg",
    alt: "Freshly detailed vehicle interior",
    icon: "seat",
  },
  {
    slug: "exterior-detailing",
    title: "Exterior Detailing",
    blurb:
      "Wash, decontamination, and paint care that brings back a deep, clean shine.",
    href: "/pricing#detailing",
    img: "/img/service-exterior.svg",
    alt: "Glossy detailed car exterior",
    icon: "car",
  },
  {
    slug: "ceramic-coatings",
    title: "Ceramic Coatings",
    blurb:
      "Long-lasting protection that enhances shine and makes cleaning easier.",
    href: "/pricing#ceramic",
    img: "/img/service-ceramic.svg",
    alt: "Water beading on a ceramic-coated vehicle",
    icon: "shield",
  },
  {
    slug: "window-tinting",
    title: "Window Tinting",
    blurb:
      "Professional tinting for privacy, UV protection, and a sleek, stylish look.",
    href: "/pricing#tint",
    img: "/img/service-tint.svg",
    alt: "Freshly tinted vehicle windows",
    icon: "window",
  },
  {
    slug: "boat-truck-detailing",
    title: "Boat & Truck Detailing",
    blurb:
      "Not just cars — we detail trucks and boats with the same premium care.",
    href: "/pricing#detailing",
    img: "/img/service-boat-truck.svg",
    alt: "Detailed boat and truck",
    icon: "boat",
  },
  {
    slug: "paint-correction",
    title: "Paint Correction",
    blurb:
      "Remove swirls and oxidation to restore a glossy, showroom finish.",
    href: "/pricing#detailing",
    img: "/img/service-paint.svg",
    alt: "Mirror-finish corrected paint",
    icon: "buffer",
  },
];

/* Three quick teaser tiles under the hero */
export interface TeaserItem {
  title: string;
  icon: ServiceIcon;
  href: string;
}

export const teasers: TeaserItem[] = [
  { title: "Auto Detailing", icon: "car", href: "/#services" },
  { title: "Ceramic Coatings", icon: "shield", href: "/pricing#ceramic" },
  { title: "Window Tinting", icon: "window", href: "/pricing#tint" },
];

/* ------------------------------------------------------------------ *
 * Badge marquee
 * ------------------------------------------------------------------ */
export const badges: string[] = [
  "Cars",
  "Trucks",
  "Boats",
  "Ceramic Coatings",
  "Window Tinting",
  "Interior & Exterior",
  "UV Protection",
  "Whitinsville, MA",
  "Quality First",
];

/* ------------------------------------------------------------------ *
 * Before / after sliders
 * ------------------------------------------------------------------ */
export interface BeforeAfterItem {
  label: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}

export const beforeAfters: BeforeAfterItem[] = [
  {
    label: "Paint Correction",
    before: { src: "/img/ba-paint-before.svg", alt: "Oxidized, swirled paint before correction" },
    after: { src: "/img/ba-paint-after.svg", alt: "Glossy corrected paint after detailing" },
  },
  {
    label: "Interior Detail",
    before: { src: "/img/ba-interior-before.svg", alt: "Dirty vehicle interior before detailing" },
    after: { src: "/img/ba-interior-after.svg", alt: "Spotless interior after detailing" },
  },
  {
    label: "Boat Restore",
    before: { src: "/img/ba-boat-before.svg", alt: "Dull boat finish before restoration" },
    after: { src: "/img/ba-boat-after.svg", alt: "Restored, glossy boat finish" },
  },
];

/* ------------------------------------------------------------------ *
 * Gallery
 * ------------------------------------------------------------------ */
export interface GalleryItem {
  src: string;
  alt: string;
}

export const gallery: GalleryItem[] = [
  { src: "/img/gallery-1.svg", alt: "Glossy detailed exterior finish" },
  { src: "/img/gallery-2.svg", alt: "Freshly cleaned interior cabin" },
  { src: "/img/gallery-3.svg", alt: "Water beading on a ceramic coating" },
  { src: "/img/gallery-4.svg", alt: "Completed window tint job" },
  { src: "/img/gallery-5.svg", alt: "Detailed pickup truck" },
  { src: "/img/gallery-6.svg", alt: "Detailed boat" },
  { src: "/img/gallery-7.svg", alt: "Mirror-finish paint correction" },
  { src: "/img/gallery-8.svg", alt: "Complete full detail" },
  { src: "/img/gallery-9.svg", alt: "Deep exterior wash" },
];

/* ------------------------------------------------------------------ *
 * Reviews (PLACEHOLDER — replace with real Google/Facebook reviews)
 * ------------------------------------------------------------------ */
export interface Review {
  quote: string;
  name: string;
  location: string;
  rating: number;
}

export const reviews: Review[] = [
  {
    quote:
      "Placeholder review — replace with a real customer testimonial. Describe the showroom-quality results and friendly service.",
    name: "Customer Name",
    location: "Whitinsville, MA",
    rating: 5,
  },
  {
    quote:
      "Placeholder review — replace with a real customer testimonial about the ceramic coating and lasting protection.",
    name: "Customer Name",
    location: "Whitinsville, MA",
    rating: 5,
  },
  {
    quote:
      "Placeholder review — replace with a real customer testimonial about window tinting and the sleek finished look.",
    name: "Customer Name",
    location: "Whitinsville, MA",
    rating: 5,
  },
];

/* ------------------------------------------------------------------ *
 * "Why Nate Smith" value cards
 * ------------------------------------------------------------------ */
export interface ValueItem {
  initial: string;
  title: string;
  blurb: string;
}

export const values: ValueItem[] = [
  {
    initial: "Q",
    title: "Quality First",
    blurb: "Premium products and meticulous work on every vehicle.",
  },
  {
    initial: "B",
    title: "Beyond the Surface",
    blurb: "Detailing that restores and protects, inside and out.",
  },
  {
    initial: "L",
    title: "Lasting Protection",
    blurb: "Ceramic coatings and tint that keep your vehicle looking new.",
  },
  {
    initial: "S",
    title: "Customer Satisfaction",
    blurb: "Your happiness comes first, every single time.",
  },
];

/* ------------------------------------------------------------------ *
 * How it works — 4 steps
 * ------------------------------------------------------------------ */
export interface Step {
  n: number;
  title: string;
  blurb: string;
}

export const steps: Step[] = [
  {
    n: 1,
    title: "Book Online",
    blurb: "Choose your service and time through our Square store.",
  },
  {
    n: 2,
    title: "Bring It In",
    blurb: "Drop your car, truck, or boat at our Whitinsville shop.",
  },
  {
    n: 3,
    title: "We Detail It",
    blurb: "Premium detailing, ceramic coating, or tint — by hand.",
  },
  {
    n: 4,
    title: "Drive Away Like New",
    blurb: "Protected, glossy, and looking brand new.",
  },
];

/* ------------------------------------------------------------------ *
 * Pricing (PLACEHOLDER amounts — confirm real prices with the shop)
 * ------------------------------------------------------------------ */
export interface PricingTier {
  name: string;
  price: string;
  unit?: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface PricingCategory {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  tiers: PricingTier[];
}

export const pricing: PricingCategory[] = [
  {
    id: "detailing",
    eyebrow: "— Detailing",
    title: "Detailing Packages",
    intro:
      "Interior, exterior, or the full treatment for cars, trucks, and boats.",
    tiers: [
      {
        name: "Express Shine",
        price: "$99",
        unit: "from",
        description: "A quick refresh that brings back the shine.",
        features: [
          "Hand wash & dry",
          "Wheels & tires cleaned",
          "Windows in & out",
          "Quick interior wipe-down",
        ],
      },
      {
        name: "Full Detail",
        price: "$249",
        unit: "from",
        description: "Our most popular — inside and out, done right.",
        featured: true,
        features: [
          "Everything in Express Shine",
          "Deep interior clean & vacuum",
          "Seats, carpets & trim restored",
          "Exterior decontamination & wax",
        ],
      },
      {
        name: "Showroom Package",
        price: "$449",
        unit: "from",
        description: "The works — paint correction and protection.",
        features: [
          "Everything in Full Detail",
          "Single-stage paint correction",
          "Sealant or coating prep",
          "Engine bay clean (optional)",
        ],
      },
    ],
  },
  {
    id: "ceramic",
    eyebrow: "— Protection",
    title: "Ceramic Coatings",
    intro:
      "Long-lasting protection that enhances shine and makes cleaning easier.",
    tiers: [
      {
        name: "1-Year Coating",
        price: "$399",
        unit: "from",
        description: "Entry-level protection and serious gloss.",
        features: ["Paint prep & decon", "1-year ceramic layer", "Hydrophobic finish"],
      },
      {
        name: "3-Year Coating",
        price: "$699",
        unit: "from",
        description: "The sweet spot of protection and value.",
        featured: true,
        features: [
          "Paint correction included",
          "3-year ceramic layer",
          "Easier washing, deeper shine",
        ],
      },
      {
        name: "5-Year Coating",
        price: "$1,099",
        unit: "from",
        description: "Maximum, long-haul protection.",
        features: [
          "Multi-stage correction",
          "5-year ceramic system",
          "Best-in-class durability",
        ],
      },
    ],
  },
  {
    id: "tint",
    eyebrow: "— Style",
    title: "Window Tinting",
    intro: "Privacy, UV protection, and a sleek, stylish look.",
    tiers: [
      {
        name: "Front Two",
        price: "$129",
        unit: "from",
        description: "Match your front windows to the rest.",
        features: ["Two front windows", "UV-blocking film", "Clean, bubble-free install"],
      },
      {
        name: "Full Vehicle",
        price: "$299",
        unit: "from",
        description: "Complete coverage, all the way around.",
        featured: true,
        features: ["All side & rear windows", "Heat & glare reduction", "Lifetime film warranty*"],
      },
      {
        name: "Premium Ceramic Tint",
        price: "$449",
        unit: "from",
        description: "Top-tier heat rejection and clarity.",
        features: ["Ceramic film", "Maximum heat rejection", "Crystal-clear visibility"],
      },
    ],
  },
];
