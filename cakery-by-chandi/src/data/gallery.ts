export const galleryCategories = [
  "All",
  "Weddings",
  "Birthdays",
  "Communion",
  "Christmas",
  "Shorteats & Sweets",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryItemCategory = Exclude<GalleryCategory, "All">;

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryItemCategory;
  aspect: "portrait" | "square" | "landscape";
  image?: {
    src: string;
    alt: string;
  };
};

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "wedding-structure",
    title: "Tiered wedding structure",
    category: "Weddings",
    aspect: "portrait",
    image: {
      src: "/images/tiered-wedding-structure.jpg",
      alt: "Two-tier white wedding cake with deep red sugar flowers and a gold topper",
    },
  },
  {
    id: "wedding-couple-structure",
    title: "Wedding structure",
    category: "Weddings",
    aspect: "portrait",
    image: {
      src: "/images/wedding-couple-structure.jpg",
      alt: "Wedding cake structure with a couple topper, draped fondant, and a baby's breath arch",
    },
  },
  {
    id: "sugar-floral",
    title: "Birthday cake and shorteats combo",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-shorteats-combo.jpg",
      alt: "Square birthday cake beside a box of patties, rolls, and cutlets",
    },
  },
  {
    id: "birthday-cake",
    title: "Birthday celebration cake",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-celebration.jpg",
      alt: "Pale yellow birthday cake with sugar florals and a gold Happy Birthday topper",
    },
  },
  {
    id: "milestone-cake",
    title: "Milestone cake",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/milestone-cake.png",
      alt: "Pink milestone cake with a fairy garden door, mushrooms, and gold names",
    },
  },
  {
    id: "birthday-sachini",
    title: "Birthday cake with fresh flowers",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-sachini.jpg",
      alt: "Pink and white birthday cake with fresh flowers and a gold Happy Birthday topper",
    },
  },
  {
    id: "birthday-jethro",
    title: "Birthday cake with cupcakes",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-jethro.jpg",
      alt: "White birthday cake with strawberry topping and matching cupcakes",
    },
  },
  {
    id: "birthday-two-tier",
    title: "Two-tier birthday cake",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-two-tier.jpg",
      alt: "Two-tier blue and white birthday cake with white roses and a gold topper",
    },
  },
  {
    id: "birthday-roses",
    title: "Birthday cake with icing flowers",
    category: "Birthdays",
    aspect: "portrait",
    image: {
      src: "/images/birthday-roses.jpg",
      alt: "White birthday cake with red sugar roses and a gold topper",
    },
  },
  {
    id: "birthday-fifty",
    title: "50th birthday cake",
    category: "Birthdays",
    aspect: "landscape",
    image: {
      src: "/images/birthday-fifty.jpg",
      alt: "Long white 50th birthday cake with wafer-paper folds and sugar flowers",
    },
  },
  {
    id: "communion-chalice",
    title: "Holy Communion cake",
    category: "Communion",
    aspect: "portrait",
    image: {
      src: "/images/holy-communion-chalice.jpg",
      alt: "Square Holy Communion cake with a gold chalice, grapes, and a cross",
    },
  },
  {
    id: "communion-hashindu",
    title: "Communion cake with chalice",
    category: "Communion",
    aspect: "portrait",
    image: {
      src: "/images/holy-communion-hashindu.jpg",
      alt: "White Holy Communion cake with a gold chalice, cross, and sugar flowers",
    },
  },
  {
    id: "christmas-table",
    title: "Christmas collection",
    category: "Christmas",
    aspect: "portrait",
    image: {
      src: "/images/christmas-collection.jpg",
      alt: "Christmas cake with a green wreath and gift boxes under a decorated tree",
    },
  },
  {
    id: "yule-log",
    title: "Cupcakes",
    category: "Christmas",
    aspect: "portrait",
    image: {
      src: "/images/christmas-cupcakes.jpg",
      alt: "Christmas cupcake boxes with red and green rose piping and ribbon bows",
    },
  },
  {
    id: "sweet-box",
    title: "Festive sweet box",
    category: "Shorteats & Sweets",
    aspect: "portrait",
    image: {
      src: "/images/festive-sweet-box.jpg",
      alt: "Box of pink, white, and lilac piped meringue sweets",
    },
  },
  {
    id: "shorteat-platter",
    title: "Shorteat platter",
    category: "Shorteats & Sweets",
    aspect: "portrait",
    image: {
      src: "/images/shorteat-platter.jpg",
      alt: "Shorteat box with mini burgers, rolls, patties, and fried bites",
    },
  },
];

export const galleryAspectClass = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
} as const;
