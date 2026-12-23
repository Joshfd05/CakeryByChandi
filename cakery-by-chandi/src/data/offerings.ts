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
            "Hello Ruvani, I would like to inquire about a milestone cake.",
          ),
        },
        image: {
          src: "/images/milestone-cakes.jpg",
          alt: "Four-tier anniversary cake with sugar florals and a gold 70 topper",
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
            "Hello Ruvani, I would like to inquire about a bento cake or cupcakes.",
          ),
        },
        image: {
          src: "/images/bento-cupcakes.jpg",
          alt: "Boxed cupcakes with piped frosting, ready for a celebration",
        },
      },
      {
        id: "holy-communion",
        title: "Holy Communion Cakes",
        description:
          "Cakes for Holy Communion, finished with a chalice, cross, and the details of the day.",
        tags: ["Communion", "Celebration"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Ruvani, I would like to inquire about a Holy Communion cake.",
          ),
        },
        image: {
          src: "/images/holy-communion-chalice.jpg",
          alt: "Square Holy Communion cake with a gold chalice, grapes, and a cross",
        },
      },
      {
        id: "birthday-structures",
        title: "Birthday Structures",
        description:
          "Tiered birthday cakes built as a centrepiece, with florals, metallics, and the details of the day.",
        tags: ["Birthdays", "Structures"],
        action: {
          label: "Inquire",
          href: whatsappHref(
            "Hello Ruvani, I would like to inquire about a birthday structure.",
          ),
        },
        image: {
          src: "/images/birthday-structures.jpg",
          alt: "Four-tier purple 18th birthday cake with sugar florals, gold leaf, and a balloon display",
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
            "Hello Ruvani, I would like to inquire about shorteats.",
          ),
        },
        image: {
          src: "/images/savory-shorteats.jpg",
          alt: "Sandwich platter box with patties, sandwiches, and fried shorteats",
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
            "Hello Ruvani, I would like to inquire about sweet boxes.",
          ),
        },
        image: {
          src: "/images/festive-sweet-box.jpg",
          alt: "Box of pink, white, and lilac piped meringue sweets",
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
