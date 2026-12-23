export type SeasonalPackage = {
  id: string;
  name: string;
  priceLkr: number;
};

export const seasonal = {
  isActive: true,
  title: "Christmas Collection",
  subtitle:
    "Make this Christmas the most delicious one ever with Cakery by Ruvani. Every cake can be customized as you wish.",
  packages: [
    { id: "christmas-cake-piece", name: "Christmas Cake (1 piece)", priceLkr: 250 },
    { id: "christmas-cake-500", name: "Christmas Cake (500 g)", priceLkr: 2500 },
    { id: "yule-log", name: "Yule Log", priceLkr: 1500 },
    { id: "bento-christmas", name: "Bento Cake (Christmas editions)", priceLkr: 1500 },
    { id: "cupcakes-6", name: "Christmas Cupcakes (Box of 6)", priceLkr: 1000 },
    { id: "cupcakes-12", name: "Christmas Cupcakes (Box of 12)", priceLkr: 2000 },
    { id: "festive-750", name: "Festive Cake (750 g)", priceLkr: 4500 },
    { id: "signature-1kg", name: "Signature Christmas Cake (1 kg)", priceLkr: 5500 },
  ],
} as const satisfies {
  isActive: boolean;
  title: string;
  subtitle: string;
  packages: readonly SeasonalPackage[];
};

export function formatLkr(amount: number) {
  return `Rs. ${amount.toLocaleString("en-US")}`;
}
