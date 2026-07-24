import Link from "next/link";
import Hero3D from "@/components/Hero3D";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import { products } from "@/lib/products";
import { whatsappLink } from "@/lib/utils";

const featured = [...products].sort((a, b) => b.releaseOrder - a.releaseOrder).slice(0, 4);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-shell grid grid-cols-1 items-center gap-10 pb-16 pt-14 md:grid-cols-2 md:gap-8 md:pb-24 md:pt-20">
          <div className="order-2 md:order-1">
            <ScrollReveal y={24}>
              <p className="eyebrow mb-5">Smile Wati iPhone · South Africa</p>
              <h1 className="text-[2.5rem] leading-[1.06] tracking-tight text-ink sm:text-5xl md:text-[3.4rem]">
                Premium iPhones at Affordable Prices
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-steel md:text-base">
                Brand New iPhones. Quality Tested. Nationwide Delivery Across South Africa.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/shop" className="btn-primary">
                  Shop Now
                </Link>
                <Link href="/prices" className="btn-secondary">
                  View Prices
                </Link>
                <a
                  href={whatsappLink("Hi Smile Wati iPhone 👋 I'd like to find out more about your iPhones.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-12 flex items-center gap-8 text-xs text-steel">
                <div>
                  <p className="text-xl font-semibold text-ink">40+</p>
                  <p>iPhone models in stock</p>
                </div>
                <div className="h-8 w-px bg-line" />
                <div>
                  <p className="text-xl font-semibold text-ink">9</p>
                  <p>provinces delivered to</p>
                </div>
                <div className="h-8 w-px bg-line" />
                <div>
                  <p className="text-xl font-semibold text-ink">100%</p>
                  <p>quality tested</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="order-1 md:order-2">
            <Hero3D />
          </div>
        </div>
      </section>

      {/* SHOP PREVIEW */}
      <section className="border-t border-line/70 bg-haze/40 py-20 md:py-28">
        <div className="container-shell">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Latest Arrivals"
              title="Our newest iPhones"
              description="From the iPhone 14 Pro to the iPhone 16 Pro Max — every device brand new, tested, and ready to ship."
            />
            <Link href="/shop" className="btn-secondary flex-none">
              View Full Shop
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-28">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why Smile Wati"
            title="Buying an iPhone should feel simple"
            description="We built our service around the things South African shoppers actually worry about when buying online."
            align="center"
          />
          <div className="mt-14">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-line/70 bg-haze/40 py-20 md:py-28">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Customer Reviews"
            title="Trusted by shoppers across South Africa"
            align="center"
          />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently asked questions"
              description="Can't find what you're looking for? Message our team directly on WhatsApp."
            />
            <ScrollReveal>
              <FAQAccordion />
              <Link href="/faq" className="mt-6 inline-block text-sm font-medium text-ink underline underline-offset-4">
                View all FAQs
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-line/70 py-20 md:py-28">
        <div className="container-shell">
          <ScrollReveal className="rounded-[2rem] bg-ink px-8 py-16 text-center text-white md:px-16 md:py-20">
            <p className="eyebrow !text-white/50 mb-4">Ready when you are</p>
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
              Chat to our team and get your iPhone sorted today
            </h2>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappLink("Hi Smile Wati iPhone 👋 I'd like to find out more about your iPhones.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                WhatsApp Us Now
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                Browse the Shop
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
