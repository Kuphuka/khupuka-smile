export type ProductFamily =
  | "iPhone X / XR"
  | "iPhone 11"
  | "iPhone 12"
  | "iPhone 13"
  | "iPhone 14"
  | "iPhone 15"
  | "iPhone 16";

export interface Product {
  slug: string;
  family: ProductFamily;
  name: string; // e.g. "iPhone 13 Pro"
  storage: string; // e.g. "256GB"
  price: number; // ZAR
  releaseOrder: number; // used for "sort by newest"
  colors: string[];
  chipset: string;
  display: string;
  camera: string;
  battery: string;
  badge: "Brand New";
}
