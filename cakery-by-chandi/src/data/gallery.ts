export const galleryCategories = [
  "All",
  "Weddings",
  "Birthdays",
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
};

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "wedding-structure",
    title: "Tiered wedding structure",
    category: "Weddings",
    aspect: "portrait",
  },
  {
    id: "sugar-floral",
    title: "Sugar floral detail",
    category: "Weddings",
    aspect: "square",
  },
  {
    id: "birthday-cake",
    title: "Birthday celebration cake",
    category: "Birthdays",
    aspect: "portrait",
  },
  {
    id: "milestone-cake",
    title: "Milestone cake",
    category: "Birthdays",
    aspect: "landscape",
  },
  {
    id: "christmas-table",
    title: "Christmas collection",
    category: "Christmas",
    aspect: "square",
  },
  {
    id: "yule-log",
    title: "Yule log",
    category: "Christmas",
    aspect: "landscape",
  },
  {
    id: "sweet-box",
    title: "Festive sweet box",
    category: "Shorteats & Sweets",
    aspect: "square",
  },
  {
    id: "shorteat-platter",
    title: "Shorteat platter",
    category: "Shorteats & Sweets",
    aspect: "landscape",
  },
];

export const galleryAspectClass = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
} as const;
