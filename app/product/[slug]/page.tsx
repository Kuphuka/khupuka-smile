import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { formatZAR, whatsappLink, orderMessage } from "@/lib/utils";
import ScrollReveal from "@/components/ScrollReveal";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} ${product.storage}`,
    description: `Buy a brand new ${product.name} (${product.storage}) in South Africa for ${formatZAR(
      product.price
    )}. Quality tested with nationwide delivery.`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <section className="py-12 md:py-16">
      <div className="container-shell">
        <nav className="mb-8 text-xs text-steel">
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-graphite">{product.family}</span>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <ScrollReveal>
            <ProductGallery product={product} />
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-full bg-haze px-3 py-1 text-[11px] font-semibold text-charcoal">
              {product.badge}
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1 text-base text-steel">{product.storage} · {product.family}</p>
            <p className="mt-5 text-3xl font-semibold text-ink">{formatZAR(product.price)}</p>

            <div className="mt-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-wide text-steel">
                Available Colours
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-graphite"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(orderMessage(product.name, product.storage, product.price))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center"
              >
                WhatsApp Order
              </a>
              <Link href="/contact" className="btn-secondary flex-1 justify-center">
                Ask a Question
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 rounded-3xl border border-line/70 p-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-steel">Chipset</p>
                <p className="mt-1 text-sm text-ink">{product.chipset}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-steel">Display</p>
                <p className="mt-1 text-sm text-ink">{product.display}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-steel">Camera</p>
                <p className="mt-1 text-sm text-ink">{product.camera}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-steel">Battery</p>
                <p className="mt-1 text-sm text-ink">{product.battery}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-haze/60 p-6">
                <p className="text-[13px] font-semibold text-ink">Warranty</p>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">
                  Covered against manufacturing defects from the date of delivery. Terms shared
                  with your order confirmation.
                </p>
              </div>
              <div className="rounded-3xl bg-haze/60 p-6">
                <p className="text-[13px] font-semibold text-ink">Delivery</p>
                <p className="mt-1.5 text-sm leading-relaxed text-steel">
                  Nationwide courier delivery, tracked door to door. 1–3 working days in major
                  metros.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <ScrollReveal>
              <p className="eyebrow mb-3">You May Also Like</p>
              <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                More from the {product.family} range
              </h2>
            </ScrollReveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
