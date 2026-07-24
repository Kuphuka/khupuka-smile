import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { products, families } from "@/lib/products";
import { formatZAR, whatsappLink, orderMessage } from "@/lib/utils";

export const metadata: Metadata = {
  title: "iPhone Prices",
  description: "Full, up-to-date price list for every iPhone model we sell in South Africa.",
};

export default function PricesPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow mb-3">Prices</p>
          <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
            Straightforward pricing, no surprises
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">
            Every price below is for a brand new, quality tested device. Tap WhatsApp Order next
            to any model to confirm stock and payment options.
          </p>
        </ScrollReveal>

        <div className="mt-14 space-y-14">
          {families.map((family) => {
            const items = products.filter((p) => p.family === family.key);
            return (
              <ScrollReveal key={family.key}>
                <h2 className="mb-5 text-xl font-semibold tracking-tight text-ink">
                  {family.label}
                </h2>
                <div className="overflow-hidden rounded-3xl border border-line/70">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-haze/70 text-xs uppercase tracking-wide text-steel">
                        <th className="px-5 py-4 font-medium md:px-8">Model</th>
                        <th className="px-5 py-4 font-medium md:px-8">Storage</th>
                        <th className="px-5 py-4 font-medium md:px-8">Price</th>
                        <th className="px-5 py-4 font-medium md:px-8 text-right">Order</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/70">
                      {items.map((p) => (
                        <tr key={p.slug} className="bg-white transition-colors hover:bg-haze/40">
                          <td className="px-5 py-4 font-medium text-ink md:px-8">
                            <Link href={`/product/${p.slug}`} className="hover:underline underline-offset-4">
                              {p.name}
                            </Link>
                          </td>
                          <td className="px-5 py-4 text-graphite md:px-8">{p.storage}</td>
                          <td className="px-5 py-4 font-semibold text-ink md:px-8">
                            {formatZAR(p.price)}
                          </td>
                          <td className="px-5 py-4 text-right md:px-8">
                            <a
                              href={whatsappLink(orderMessage(p.name, p.storage, p.price))}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-85"
                            >
                              WhatsApp
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
