import standing from "@/assets/stain-remover-standing.jpg";
import front from "@/assets/stain-remover-front.jpg";
import back from "@/assets/stain-remover-back.jpg";
import box from "@/assets/sheets-box.jpg";
import fan from "@/assets/sheets-fan.jpg";
import inBox from "@/assets/sheets-in-box.jpg";

export type ProductId = "stain-remover" | "detergent-sheets";

export interface Product {
  id: ProductId;
  name: string;
  shortName: string;
  size: string;
  price: number;
  tagline: string;
  description: string;
  badges: string[];
  image: string;
  gallery: string[];
  usage: string[];
}

/** Store settings. Leave a value null to hide the feature rather than show an invented promise. */
export const STORE_CONFIG = {
  /** Bundle price for the Duo in rupees; null = sold at the sum of both products, no saving shown. */
  duoPrice: null as number | null,
  /** Free-shipping threshold in rupees; null = no free-shipping bar. */
  freeShippingThreshold: null as number | null,
};

export const PRODUCTS: Record<ProductId, Product> = {
  "stain-remover": {
    id: "stain-remover",
    name: "RELUIRE Wash & Clean — Instant Stain Remover",
    shortName: "Instant Stain Remover",
    size: "100 ml",
    price: 299,
    tagline: "Spray. Rub. Wash. Gone.",
    description:
      "Enzyme powered fabric care for everyday stains like coffee, curry and ketchup. Colour safe, with no bleach, and safe on all fabrics.",
    badges: ["Safe on All Fabrics", "Colour Safe", "Enzyme Powered", "No Bleach"],
    image: standing,
    gallery: [standing, front, back],
    usage: [
      "Spray directly onto the stain.",
      "Leave for 3–5 minutes.",
      "Gently rub using fingers or a soft brush.",
      "Wash normally by hand or machine.",
      "For old stains, repeat if necessary.",
    ],
  },
  "detergent-sheets": {
    id: "detergent-sheets",
    name: "RELUIRE Wash & Clean — Laundry Detergent Sheets",
    shortName: "Laundry Detergent Sheets",
    size: "30 Sheets",
    price: 699,
    tagline: "Powerful Clean. Ultra Convenient. No Mess.",
    description:
      "Pro enzyme based laundry detergent sheets. Gentle on fabrics, with long lasting fragrance, for all machines.",
    badges: ["Pro Enzyme Based", "Gentle on Fabrics", "For All Machines", "30 Sheets"],
    image: box,
    gallery: [box, inBox, fan],
    usage: [
      "Add one sheet directly into the drum with your laundry.",
      "Run your normal wash cycle — the sheet dissolves in water.",
    ],
  },
};

export const PRODUCT_LIST: Product[] = [PRODUCTS["stain-remover"], PRODUCTS["detergent-sheets"]];

export const formatINR = (n: number) =>
  "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
