import type { Product } from "@/types/theme";

/**
 * Single source of truth for product imagery. Components must read image
 * paths from here (or from `DEFAULT_THEME`) — never hardcode them.
 *
 * Photos live in `public/images/` (Pexels, free license — see README
 * "Image credits"). `PRODUCT_IMAGE_FALLBACK` is the safety net shown when a
 * product image fails to load; the original SVG illustrations are kept in
 * `public/images/` but no longer referenced.
 */
export const PRODUCT_IMAGE_FALLBACK = "/images/p9.jpg";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "gan-charger-65w",
    title: "PortKit 65W GaN Charger",
    price: "$49.00",
    spec: "65W Dual USB-C · PD 3.0",
    imageUrl: "/images/p6.jpg",
  },
  {
    id: "usbc-cable-240w",
    title: "Braided USB-C Cable",
    price: "$19.00",
    spec: "240W · 2m Aramid Weave",
    imageUrl: "/images/p5.jpg",
  },
  {
    id: "power-bank-10k",
    title: "Slim MagPower 10K",
    price: "$59.00",
    spec: "10,000mAh · 20W MagSafe",
    imageUrl: "/images/p4.jpg",
  },
  {
    id: "studio-earbuds",
    title: "Pulse ANC Earbuds",
    price: "$89.00",
    spec: "Hybrid ANC · 32h Battery",
    imageUrl: "/images/p3.jpg",
  },
  {
    id: "usbc-hub-7in1",
    title: "7-in-1 Aluminum Hub",
    price: "$45.00",
    spec: "4K60 HDMI · 100W Pass-Through",
    imageUrl: "/images/p7.jpg",
  },
  {
    id: "desk-phone-stand",
    title: "Weighted Desk Stand",
    price: "$34.00",
    spec: "CNC Alloy · Dual-Axis Hinge",
    imageUrl: "/images/p8.jpg",
  },
];
