import { Product } from "@/lib/types";

const COLOR_MAP: Record<string, string> = {
  Black: "#2b2b2d",
  White: "#f2f2f0",
  Silver: "#e9e9ea",
  "Space Gray": "#54534f",
  "Space Black": "#3a3a3c",
  Midnight: "#1c1c26",
  Starlight: "#f1ece1",
  Blue: "#5b7a9d",
  "Pacific Blue": "#2c4356",
  "Sierra Blue": "#a9c2d6",
  "Alpine Green": "#5b6653",
  Green: "#7b8a6f",
  Yellow: "#e8d998",
  Purple: "#8d87a3",
  "Deep Purple": "#4e4a5c",
  Pink: "#e9c7ca",
  Coral: "#e08a6f",
  "(PRODUCT)RED": "#a12b30",
  "Midnight Green": "#3f4a44",
  Graphite: "#48474a",
  "Black Titanium": "#3c3a37",
  "White Titanium": "#e5e1d8",
  "Blue Titanium": "#4f5d6b",
  "Natural Titanium": "#8f897d",
  "Desert Titanium": "#9a8467",
  Teal: "#5f7c78",
  Ultramarine: "#4a5b9e",
};

function hasDynamicIsland(product: Pick<Product, "family" | "name">) {
  if (product.family === "iPhone 16" || product.family === "iPhone 15") return true;
  if (product.family === "iPhone 14" && product.name.includes("Pro")) return true;
  return false;
}

export default function PhoneMockup({
  product,
  color,
  className = "",
}: {
  product: Pick<Product, "family" | "name" | "colors">;
  color?: string;
  className?: string;
}) {
  const activeColor = color && COLOR_MAP[color] ? color : product.colors[0];
  const fill = COLOR_MAP[activeColor] ?? "#2b2b2d";
  const island = hasDynamicIsland(product);
  const isPro = product.name.includes("Pro");

  return (
    <svg
      viewBox="0 0 300 620"
      className={className}
      role="img"
      aria-label={`${product.name} in ${activeColor}`}
    >
      <defs>
        <linearGradient id={`body-${fill}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity="1" />
          <stop offset="100%" stopColor={fill} stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="glass-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="screen-glow" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#3a3a3d" />
          <stop offset="100%" stopColor="#0a0a0c" />
        </radialGradient>
      </defs>

      {/* body */}
      <rect x="20" y="10" width="260" height="600" rx="56" fill={`url(#body-${fill})`} />
      {/* frame inset */}
      <rect x="26" y="16" width="248" height="588" rx="50" fill="none" stroke="#000" strokeOpacity="0.15" strokeWidth="1" />
      {/* screen */}
      <rect x="34" y="30" width="232" height="560" rx="42" fill="url(#screen-glow)" />
      {/* sheen */}
      <rect x="20" y="10" width="260" height="600" rx="56" fill="url(#glass-sheen)" />

      {/* notch or dynamic island */}
      {island ? (
        <rect x="118" y="46" width="64" height="22" rx="11" fill="#000" />
      ) : (
        <path d="M118 30 h64 a10 10 0 0 1 10 10 v6 a14 14 0 0 1 -14 14 h-56 a14 14 0 0 1 -14 -14 v-6 a10 10 0 0 1 10 -10 z" fill="#000" />
      )}

      {/* camera module */}
      {isPro ? (
        <g>
          <rect x="42" y="42" width="86" height="86" rx="22" fill="#000" fillOpacity="0.28" />
          <circle cx="66" cy="66" r="15" fill="#000" fillOpacity="0.55" />
          <circle cx="104" cy="66" r="15" fill="#000" fillOpacity="0.55" />
          <circle cx="66" cy="104" r="15" fill="#000" fillOpacity="0.55" />
          <circle cx="66" cy="66" r="7" fill="#1a2c3d" />
          <circle cx="104" cy="66" r="7" fill="#1a2c3d" />
          <circle cx="66" cy="104" r="7" fill="#1a2c3d" />
        </g>
      ) : (
        <g>
          <rect x="42" y="42" width="66" height="66" rx="20" fill="#000" fillOpacity="0.28" />
          <circle cx="60" cy="60" r="13" fill="#000" fillOpacity="0.55" />
          <circle cx="90" cy="60" r="13" fill="#000" fillOpacity="0.55" />
          <circle cx="60" cy="60" r="6" fill="#1a2c3d" />
          <circle cx="90" cy="60" r="6" fill="#1a2c3d" />
        </g>
      )}

      {/* side buttons */}
      <rect x="14" y="140" width="6" height="46" rx="3" fill={fill} />
      <rect x="14" y="200" width="6" height="70" rx="3" fill={fill} />
      <rect x="280" y="170" width="6" height="86" rx="3" fill={fill} />
    </svg>
  );
}
