import { MOCK_PRODUCTS, PRODUCT_IMAGE_FALLBACK } from "@/lib/mock-products";

export interface Category {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

// Category photos are borrowed from product images so image paths stay in
// one place (lib/mock-products.ts).
function imageOf(productId: string): string {
  return (
    MOCK_PRODUCTS.find((p) => p.id === productId)?.imageUrl ??
    PRODUCT_IMAGE_FALLBACK
  );
}

export const CATEGORIES: Category[] = [
  {
    id: "chargers",
    title: "Chargers",
    description: "GaN wall chargers and power banks for every bag.",
    imageUrl: imageOf("gan-charger-65w"),
  },
  {
    id: "cables",
    title: "Cables",
    description: "Braided USB-C cables rated up to 240W.",
    imageUrl: imageOf("usbc-cable-240w"),
  },
  {
    id: "audio",
    title: "Audio",
    description: "ANC earbuds tuned for focus and travel.",
    imageUrl: imageOf("studio-earbuds"),
  },
  {
    id: "desk-gear",
    title: "Desk Gear",
    description: "Hubs and stands for a clean, modular desk.",
    imageUrl: imageOf("desk-phone-stand"),
  },
];