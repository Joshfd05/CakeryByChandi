import { whatsappHref } from "@/data/business";

export type OfferingAction = {
  label: "Explore" | "Inquire";
  href: string;
};

export type Offering = {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  action: OfferingAction;
  image?: {
    src: string;
    alt: string;
  };
};

export type OfferingTab = {
  id: "cakes-weddings" | "shorteats-sweets";
  label: string;
  items: readonly Offering[];
};

export const offeringTabs: readonly OfferingTab[] = [
  {
    id: "cakes-weddings",
    label: "Cakes & Weddings",
    items: [
      {
        id: "wedding-structures",
        title: "Wedding Structures & Tiered Cakes",
        description:
          "Tiered cakes and wedding structures finished with handmade sugar florals.",
        tags: ["Weddings", "Structures", "Sugar florals"],
        action: { label: "Explore", href: "#weddings" },
        image: {
          src: "/images/wedding-structures.jpg",
          alt: "Tiered wedding cake with handmade sugar florals",
        },
      },
      {
        id: "birthday-cakes",
        title: "Custom Birthday Cakes",
        description:
          "Birthday cakes designed around the person, the palette, and the celebration.",
        tags: ["Birthdays", "Custom"],
        action: { label: "Explore", href: "#gallery" },
        image: {
          src: "/images/birthday-cakes.jpg",
          alt: "White birthday cake with a pink lily, rose, and pearl draping",
        },
      },
      {
        id: "milestone-cakes",
        title: "Milestone & Anniversary Cakes",
        description:
          "Cakes for anniversaries and milestones, composed to suit the gathering.",
        tags: ["Milestones", "Anniversary"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Chandi, I would like to inquire about a milestone cake.",
          ),
        },
      },
      {
        id: "bento-cupcakes",
        title: "Bento & Cupcake Boxes",
        description:
          "Smaller celebrations: bento cakes and cupcake boxes, including seasonal editions.",
        tags: ["Bento", "Cupcakes"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Chandi, I would like to inquire about a bento cake or cupcakes.",
          ),
        },
      },
    ],
  },
  {
    id: "shorteats-sweets",
    label: "Shorteats & Sweets",
    items: [
      {
        id: "savory-shorteats",
        title: "Savory Shorteats & Sandwich Platters",
        description:
          "Savory shorteats and sandwich platters for gatherings and celebrations.",
        tags: ["Shorteats", "Platters"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Chandi, I would like to inquire about shorteats.",
          ),
        },
      },
      {
        id: "sweet-boxes",
        title: "Wedding & Festive Sweet Boxes",
        description: "Sweet boxes prepared for weddings and festive tables.",
        tags: ["Weddings", "Festive"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Chandi, I would like to inquire about sweet boxes.",
          ),
        },
      },
      {
        id: "piped-treats",
        title: "Chocolate & Rose-Piped Treats",
        description:
          "Chocolate pieces and rose-piped sweets for gifting and dessert tables.",
        tags: ["Chocolate", "Piped"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Chandi, I would like to inquire about chocolate and piped treats.",
          ),
        },
      },
    ],
  },
];

export const weddingShowcase = [
  {
    title: "Tiered cakes",
    text: "Stacked celebration cakes with a calm, formal silhouette.",
  },
  {
    title: "Wedding structures",
    text: "Cakes built as part of the wedding table.",
  },
  {
    title: "Sugar florals",
    text: "Handmade sugar flowers finished for the cake.",
  },
] as const;
