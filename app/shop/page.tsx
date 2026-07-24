import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Shop iPhones",
  description:
    "Browse brand new, quality tested iPhones from iPhone X to iPhone 16. Live search, filter by model, storage and price.",
};

export default function ShopPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow mb-3">Shop</p>
          <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
            Every iPhone, brand new
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">
            Search, filter, and sort to find the exact model and storage you need — all quality
            tested and ready for nationwide delivery.
          </p>
        </ScrollReveal>

        <div className="mt-12">
          <ProductGrid />
        </div>
      </div>
    </section>
  );
}
