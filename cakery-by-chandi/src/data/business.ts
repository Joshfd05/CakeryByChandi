export const business = {
  name: "Cakery by Chandi",
  shortName: "Ruvani",
  founder: "Ruvani Fernando",
  location: "Wennappuwa, Sri Lanka",
  phoneDisplay: "077 624 0242",
  phoneE164: "94776240242",
  tiktokUrl: "https://www.tiktok.com/@cakeryby.chandi",
  tiktokHandle: "@cakeryby.chandi",
  instagramUrl: "https://www.instagram.com/cakery_by_chandii",
  instagramHandle: "@cakery_by_chandii",
  facebookUrl:
    "https://www.facebook.com/people/Cakery-by-Chandi/100076172078362/",
  tagline: "Custom cakes, wedding structures & shorteats",
  logo: "/logo-light.png",
  logoDark: "/logo-dark.png",
  logoMark: "/logo-mark.png",
} as const;

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${business.phoneE164}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultInquiry = `Hello ${business.shortName}, I would like to inquire about a cake.`;

export type NavItem = {
  label: string;
  href: string;
  seasonal?: boolean;
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Christmas", href: "#christmas", seasonal: true },
  { label: "Creations", href: "#creations" },
  { label: "Weddings", href: "#weddings" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const satisfies readonly NavItem[];

export const craftAndTraining = {
  mentor: "Nayomi Jayamaha",
  school: "Nayomi's Bakery Line, Sri Lanka",
  highlightNote: "Graduated as a standout student",
  summary:
    "Ruvani's practice is grounded in classical cake artistry, sugar-craft, and wedding structures, shaped through her studies with Nayomi Jayamaha at Nayomi's Bakery Line.",
} as const;

export const atelierStory = {
  eyebrow: "The atelier",
  title: "Meet",
  emphasis: "Ruvani",
  quote:
    "A cake should feel considered - in structure, in sugar, and in the way it meets the table.",
  signature: "Ruvani Fernando",
  portrait: {
    src: "/images/ruvani-training-award.jpg",
    alt: "Ruvani Fernando receiving a trophy",
    width: 1024,
    height: 732,
  },
  paragraphs: [
    "Cakery by Chandi is the personal atelier of Ruvani Fernando in Wennappuwa, Sri Lanka. Cakes, wedding structures, and shorteats are made to order.",
    "Each order starts as a conversation on WhatsApp: the occasion, the date, and the cake, sweets, or structure to match it.",
  ],
} as const;

export const craftHighlights = [
  { label: "Custom cakes", detail: "Shaped around the occasion" },
  { label: "Wedding structures", detail: "Tiered cakes and sugar florals" },
  { label: "Shorteats & sweets", detail: "Platters and festive boxes" },
  { label: "WhatsApp orders", detail: "Arranged directly with Ruvani" },
] as const;

export const craftRows = [
  {
    number: "01",
    title: "Classical cake artistry",
    text: "Celebration cakes finished with the structure, proportion, and piping of classical cake work.",
  },
  {
    number: "02",
    title: "Sugar-craft",
    text: "Handmade sugar florals and detailing, shaped for weddings and milestone tables.",
  },
  {
    number: "03",
    title: "Wedding structures",
    text: "Tiered cakes and wedding structures designed as the centre of the celebration.",
  },
] as const;
