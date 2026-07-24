import { Product } from "./types";

const specs = {
  x: {
    chipset: "A11 Bionic",
    display: "5.8\" Super Retina OLED",
    camera: "Dual 12MP Wide + Telephoto",
    battery: "Up to 21 hours video playback",
  },
  xr: {
    chipset: "A12 Bionic",
    display: "6.1\" Liquid Retina LCD",
    camera: "Single 12MP Wide",
    battery: "Up to 16 hours video playback",
  },
  i11: {
    chipset: "A13 Bionic",
    display: "6.1\" Liquid Retina LCD",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 17 hours video playback",
  },
  i11pro: {
    chipset: "A13 Bionic",
    display: "5.8\" Super Retina XDR OLED",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto",
    battery: "Up to 18 hours video playback",
  },
  i11pm: {
    chipset: "A13 Bionic",
    display: "6.5\" Super Retina XDR OLED",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto",
    battery: "Up to 20 hours video playback",
  },
  i12mini: {
    chipset: "A14 Bionic",
    display: "5.4\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 15 hours video playback",
  },
  i12: {
    chipset: "A14 Bionic",
    display: "6.1\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 17 hours video playback",
  },
  i12pro: {
    chipset: "A14 Bionic",
    display: "6.1\" Super Retina XDR OLED",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto, LiDAR",
    battery: "Up to 17 hours video playback",
  },
  i12pm: {
    chipset: "A14 Bionic",
    display: "6.7\" Super Retina XDR OLED",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto, LiDAR",
    battery: "Up to 20 hours video playback",
  },
  i13mini: {
    chipset: "A15 Bionic",
    display: "5.4\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 17 hours video playback",
  },
  i13: {
    chipset: "A15 Bionic",
    display: "6.1\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 19 hours video playback",
  },
  i13pro: {
    chipset: "A15 Bionic",
    display: "6.1\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto, LiDAR",
    battery: "Up to 22 hours video playback",
  },
  i13pm: {
    chipset: "A15 Bionic",
    display: "6.7\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 12MP Wide + Ultra Wide + Telephoto, LiDAR",
    battery: "Up to 28 hours video playback",
  },
  i14: {
    chipset: "A15 Bionic",
    display: "6.1\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 20 hours video playback",
  },
  i14plus: {
    chipset: "A15 Bionic",
    display: "6.7\" Super Retina XDR OLED",
    camera: "Dual 12MP Wide + Ultra Wide",
    battery: "Up to 26 hours video playback",
  },
  i14pro: {
    chipset: "A16 Bionic",
    display: "6.1\" Super Retina XDR OLED, ProMotion, Dynamic Island",
    camera: "Triple 48MP Wide + Ultra Wide + Telephoto",
    battery: "Up to 23 hours video playback",
  },
  i14pm: {
    chipset: "A16 Bionic",
    display: "6.7\" Super Retina XDR OLED, ProMotion, Dynamic Island",
    camera: "Triple 48MP Wide + Ultra Wide + Telephoto",
    battery: "Up to 29 hours video playback",
  },
  i15: {
    chipset: "A16 Bionic",
    display: "6.1\" Super Retina XDR OLED, Dynamic Island",
    camera: "Dual 48MP Wide + Ultra Wide",
    battery: "Up to 20 hours video playback",
  },
  i15plus: {
    chipset: "A16 Bionic",
    display: "6.7\" Super Retina XDR OLED, Dynamic Island",
    camera: "Dual 48MP Wide + Ultra Wide",
    battery: "Up to 26 hours video playback",
  },
  i15pro: {
    chipset: "A17 Pro",
    display: "6.1\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 48MP Wide + Ultra Wide + Telephoto",
    battery: "Up to 23 hours video playback",
  },
  i15pm: {
    chipset: "A17 Pro",
    display: "6.7\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 48MP Wide + Ultra Wide + 5x Telephoto",
    battery: "Up to 29 hours video playback",
  },
  i16: {
    chipset: "A18",
    display: "6.1\" Super Retina XDR OLED, Dynamic Island",
    camera: "Dual 48MP Wide + Ultra Wide, Camera Control",
    battery: "Up to 22 hours video playback",
  },
  i16plus: {
    chipset: "A18",
    display: "6.7\" Super Retina XDR OLED, Dynamic Island",
    camera: "Dual 48MP Wide + Ultra Wide, Camera Control",
    battery: "Up to 27 hours video playback",
  },
  i16pro: {
    chipset: "A18 Pro",
    display: "6.3\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 48MP Wide + Ultra Wide + Telephoto, Camera Control",
    battery: "Up to 27 hours video playback",
  },
  i16pm: {
    chipset: "A18 Pro",
    display: "6.9\" Super Retina XDR OLED, ProMotion",
    camera: "Triple 48MP Wide + Ultra Wide + 5x Telephoto, Camera Control",
    battery: "Up to 33 hours video playback",
  },
};

const badge = "Brand New" as const;

export const products: Product[] = [
  // iPhone X / XR
  { slug: "iphone-x-64gb", family: "iPhone X / XR", name: "iPhone X", storage: "64GB", price: 4549, releaseOrder: 1, colors: ["Space Gray", "Silver"], badge, ...specs.x },
  { slug: "iphone-x-256gb", family: "iPhone X / XR", name: "iPhone X", storage: "256GB", price: 4899, releaseOrder: 1, colors: ["Space Gray", "Silver"], badge, ...specs.x },
  { slug: "iphone-xr-64gb", family: "iPhone X / XR", name: "iPhone XR", storage: "64GB", price: 4649, releaseOrder: 2, colors: ["Black", "White", "Blue", "Coral", "(PRODUCT)RED", "Yellow"], badge, ...specs.xr },
  { slug: "iphone-xr-128gb", family: "iPhone X / XR", name: "iPhone XR", storage: "128GB", price: 4899, releaseOrder: 2, colors: ["Black", "White", "Blue", "Coral", "(PRODUCT)RED", "Yellow"], badge, ...specs.xr },

  // iPhone 11
  { slug: "iphone-11-64gb", family: "iPhone 11", name: "iPhone 11", storage: "64GB", price: 5499, releaseOrder: 3, colors: ["Black", "Green", "Yellow", "Purple", "(PRODUCT)RED", "White"], badge, ...specs.i11 },
  { slug: "iphone-11-128gb", family: "iPhone 11", name: "iPhone 11", storage: "128GB", price: 5899, releaseOrder: 3, colors: ["Black", "Green", "Yellow", "Purple", "(PRODUCT)RED", "White"], badge, ...specs.i11 },
  { slug: "iphone-11-256gb", family: "iPhone 11", name: "iPhone 11", storage: "256GB", price: 6299, releaseOrder: 3, colors: ["Black", "Green", "Yellow", "Purple", "(PRODUCT)RED", "White"], badge, ...specs.i11 },
  { slug: "iphone-11-pro-256gb", family: "iPhone 11", name: "iPhone 11 Pro", storage: "256GB", price: 7499, releaseOrder: 4, colors: ["Midnight Green", "Space Gray", "Silver"], badge, ...specs.i11pro },
  { slug: "iphone-11-pro-max-256gb", family: "iPhone 11", name: "iPhone 11 Pro Max", storage: "256GB", price: 8099, releaseOrder: 4, colors: ["Midnight Green", "Space Gray", "Silver"], badge, ...specs.i11pm },

  // iPhone 12
  { slug: "iphone-12-mini-64gb", family: "iPhone 12", name: "iPhone 12 Mini", storage: "64GB", price: 5799, releaseOrder: 5, colors: ["Black", "White", "Blue", "Green", "(PRODUCT)RED", "Purple"], badge, ...specs.i12mini },
  { slug: "iphone-12-mini-128gb", family: "iPhone 12", name: "iPhone 12 Mini", storage: "128GB", price: 6299, releaseOrder: 5, colors: ["Black", "White", "Blue", "Green", "(PRODUCT)RED", "Purple"], badge, ...specs.i12mini },
  { slug: "iphone-12-64gb", family: "iPhone 12", name: "iPhone 12", storage: "64GB", price: 6099, releaseOrder: 5, colors: ["Black", "White", "Blue", "Green", "(PRODUCT)RED", "Purple"], badge, ...specs.i12 },
  { slug: "iphone-12-128gb", family: "iPhone 12", name: "iPhone 12", storage: "128GB", price: 6699, releaseOrder: 5, colors: ["Black", "White", "Blue", "Green", "(PRODUCT)RED", "Purple"], badge, ...specs.i12 },
  { slug: "iphone-12-pro-256gb", family: "iPhone 12", name: "iPhone 12 Pro", storage: "256GB", price: 8699, releaseOrder: 6, colors: ["Graphite", "Silver", "Pacific Blue"], badge, ...specs.i12pro },
  { slug: "iphone-12-pro-max-128gb", family: "iPhone 12", name: "iPhone 12 Pro Max", storage: "128GB", price: 9699, releaseOrder: 6, colors: ["Graphite", "Silver", "Pacific Blue"], badge, ...specs.i12pm },
  { slug: "iphone-12-pro-max-256gb", family: "iPhone 12", name: "iPhone 12 Pro Max", storage: "256GB", price: 10499, releaseOrder: 6, colors: ["Graphite", "Silver", "Pacific Blue"], badge, ...specs.i12pm },

  // iPhone 13
  { slug: "iphone-13-mini-128gb", family: "iPhone 13", name: "iPhone 13 Mini", storage: "128GB", price: 7799, releaseOrder: 7, colors: ["Midnight", "Starlight", "Blue", "Pink", "(PRODUCT)RED", "Green"], badge, ...specs.i13mini },
  { slug: "iphone-13-128gb", family: "iPhone 13", name: "iPhone 13", storage: "128GB", price: 7999, releaseOrder: 7, colors: ["Midnight", "Starlight", "Blue", "Pink", "(PRODUCT)RED", "Green"], badge, ...specs.i13 },
  { slug: "iphone-13-256gb", family: "iPhone 13", name: "iPhone 13", storage: "256GB", price: 8699, releaseOrder: 7, colors: ["Midnight", "Starlight", "Blue", "Pink", "(PRODUCT)RED", "Green"], badge, ...specs.i13 },
  { slug: "iphone-13-pro-128gb", family: "iPhone 13", name: "iPhone 13 Pro", storage: "128GB", price: 10499, releaseOrder: 8, colors: ["Graphite", "Silver", "Sierra Blue", "Alpine Green"], badge, ...specs.i13pro },
  { slug: "iphone-13-pro-256gb", family: "iPhone 13", name: "iPhone 13 Pro", storage: "256GB", price: 11499, releaseOrder: 8, colors: ["Graphite", "Silver", "Sierra Blue", "Alpine Green"], badge, ...specs.i13pro },
  { slug: "iphone-13-pro-max-128gb", family: "iPhone 13", name: "iPhone 13 Pro Max", storage: "128GB", price: 11499, releaseOrder: 8, colors: ["Graphite", "Silver", "Sierra Blue", "Alpine Green"], badge, ...specs.i13pm },
  { slug: "iphone-13-pro-max-256gb", family: "iPhone 13", name: "iPhone 13 Pro Max", storage: "256GB", price: 12499, releaseOrder: 8, colors: ["Graphite", "Silver", "Sierra Blue", "Alpine Green"], badge, ...specs.i13pm },

  // iPhone 14
  { slug: "iphone-14-128gb", family: "iPhone 14", name: "iPhone 14", storage: "128GB", price: 9499, releaseOrder: 9, colors: ["Midnight", "Starlight", "Blue", "Purple", "(PRODUCT)RED", "Yellow"], badge, ...specs.i14 },
  { slug: "iphone-14-256gb", family: "iPhone 14", name: "iPhone 14", storage: "256GB", price: 10199, releaseOrder: 9, colors: ["Midnight", "Starlight", "Blue", "Purple", "(PRODUCT)RED", "Yellow"], badge, ...specs.i14 },
  { slug: "iphone-14-plus-128gb", family: "iPhone 14", name: "iPhone 14 Plus", storage: "128GB", price: 10199, releaseOrder: 9, colors: ["Midnight", "Starlight", "Blue", "Purple", "(PRODUCT)RED", "Yellow"], badge, ...specs.i14plus },
  { slug: "iphone-14-plus-256gb", family: "iPhone 14", name: "iPhone 14 Plus", storage: "256GB", price: 10899, releaseOrder: 9, colors: ["Midnight", "Starlight", "Blue", "Purple", "(PRODUCT)RED", "Yellow"], badge, ...specs.i14plus },
  { slug: "iphone-14-pro-128gb", family: "iPhone 14", name: "iPhone 14 Pro", storage: "128GB", price: 12499, releaseOrder: 10, colors: ["Space Black", "Silver", "Deep Purple"], badge, ...specs.i14pro },
  { slug: "iphone-14-pro-256gb", family: "iPhone 14", name: "iPhone 14 Pro", storage: "256GB", price: 13499, releaseOrder: 10, colors: ["Space Black", "Silver", "Deep Purple"], badge, ...specs.i14pro },
  { slug: "iphone-14-pro-max-128gb", family: "iPhone 14", name: "iPhone 14 Pro Max", storage: "128GB", price: 13999, releaseOrder: 10, colors: ["Space Black", "Silver", "Deep Purple"], badge, ...specs.i14pm },
  { slug: "iphone-14-pro-max-256gb", family: "iPhone 14", name: "iPhone 14 Pro Max", storage: "256GB", price: 15299, releaseOrder: 10, colors: ["Space Black", "Silver", "Deep Purple"], badge, ...specs.i14pm },

  // iPhone 15
  { slug: "iphone-15-128gb", family: "iPhone 15", name: "iPhone 15", storage: "128GB", price: 12999, releaseOrder: 11, colors: ["Black", "Blue", "Green", "Yellow", "Pink"], badge, ...specs.i15 },
  { slug: "iphone-15-256gb", family: "iPhone 15", name: "iPhone 15", storage: "256GB", price: 13999, releaseOrder: 11, colors: ["Black", "Blue", "Green", "Yellow", "Pink"], badge, ...specs.i15 },
  { slug: "iphone-15-plus-128gb", family: "iPhone 15", name: "iPhone 15 Plus", storage: "128GB", price: 13499, releaseOrder: 11, colors: ["Black", "Blue", "Green", "Yellow", "Pink"], badge, ...specs.i15plus },
  { slug: "iphone-15-plus-256gb", family: "iPhone 15", name: "iPhone 15 Plus", storage: "256GB", price: 14499, releaseOrder: 11, colors: ["Black", "Blue", "Green", "Yellow", "Pink"], badge, ...specs.i15plus },
  { slug: "iphone-15-pro-256gb", family: "iPhone 15", name: "iPhone 15 Pro", storage: "256GB", price: 16299, releaseOrder: 12, colors: ["Black Titanium", "White Titanium", "Blue Titanium", "Natural Titanium"], badge, ...specs.i15pro },
  { slug: "iphone-15-pro-max-256gb", family: "iPhone 15", name: "iPhone 15 Pro Max", storage: "256GB", price: 17999, releaseOrder: 12, colors: ["Black Titanium", "White Titanium", "Blue Titanium", "Natural Titanium"], badge, ...specs.i15pm },
  { slug: "iphone-15-pro-max-512gb", family: "iPhone 15", name: "iPhone 15 Pro Max", storage: "512GB", price: 19299, releaseOrder: 12, colors: ["Black Titanium", "White Titanium", "Blue Titanium", "Natural Titanium"], badge, ...specs.i15pm },

  // iPhone 16
  { slug: "iphone-16-128gb", family: "iPhone 16", name: "iPhone 16", storage: "128GB", price: 15999, releaseOrder: 13, colors: ["Black", "White", "Pink", "Teal", "Ultramarine"], badge, ...specs.i16 },
  { slug: "iphone-16-256gb", family: "iPhone 16", name: "iPhone 16", storage: "256GB", price: 16999, releaseOrder: 13, colors: ["Black", "White", "Pink", "Teal", "Ultramarine"], badge, ...specs.i16 },
  { slug: "iphone-16-plus-128gb", family: "iPhone 16", name: "iPhone 16 Plus", storage: "128GB", price: 17499, releaseOrder: 13, colors: ["Black", "White", "Pink", "Teal", "Ultramarine"], badge, ...specs.i16plus },
  { slug: "iphone-16-pro-128gb", family: "iPhone 16", name: "iPhone 16 Pro", storage: "128GB", price: 19499, releaseOrder: 14, colors: ["Black Titanium", "White Titanium", "Desert Titanium", "Natural Titanium"], badge, ...specs.i16pro },
  { slug: "iphone-16-pro-max-256gb", family: "iPhone 16", name: "iPhone 16 Pro Max", storage: "256GB", price: 23499, releaseOrder: 14, colors: ["Black Titanium", "White Titanium", "Desert Titanium", "Natural Titanium"], badge, ...specs.i16pm },
];

export const families: ProductFamilyMeta[] = [
  { key: "iPhone X / XR", label: "iPhone X / XR" },
  { key: "iPhone 11", label: "iPhone 11" },
  { key: "iPhone 12", label: "iPhone 12" },
  { key: "iPhone 13", label: "iPhone 13" },
  { key: "iPhone 14", label: "iPhone 14" },
  { key: "iPhone 15", label: "iPhone 15" },
  { key: "iPhone 16", label: "iPhone 16" },
];

interface ProductFamilyMeta {
  key: Product["family"];
  label: string;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  return products
    .filter((p) => p.family === product.family && p.slug !== product.slug)
    .slice(0, count);
}

export const storageOptions = Array.from(new Set(products.map((p) => p.storage))).sort(
  (a, b) => parseInt(a) - parseInt(b)
);

export const priceRange = {
  min: Math.min(...products.map((p) => p.price)),
  max: Math.max(...products.map((p) => p.price)),
};
