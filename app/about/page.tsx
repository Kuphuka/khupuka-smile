import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import WhyChooseUs from "@/components/WhyChooseUs";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description: "Smile Wati iPhone is a trusted South African iPhone retailer selling brand new, quality tested devices nationwide.",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-14 md:py-20">
        <div className="container-shell">
          <ScrollReveal className="max-w-2xl">
            <p className="eyebrow mb-3">About Us</p>
            <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
              A South African retailer built on trust
            </h1>
            <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">
              Smile Wati iPhone started with a simple idea: buying a brand new iPhone in South
              Africa should be affordable, transparent, and easy — without compromising on
              quality or after-sales support.
            </p>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <ScrollReveal className="rounded-3xl border border-line/70 p-8">
              <p className="text-3xl font-semibold text-ink">01</p>
              <p className="mt-4 text-[15px] font-semibold text-ink">We source carefully</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Every device is sourced from vetted suppliers and checked before it's listed for
                sale.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="rounded-3xl border border-line/70 p-8">
              <p className="text-3xl font-semibold text-ink">02</p>
              <p className="mt-4 text-[15px] font-semibold text-ink">We test every unit</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Screen, battery, cameras, and connectivity are all verified before an order ships.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.16} className="rounded-3xl border border-line/70 p-8">
              <p className="text-3xl font-semibold text-ink">03</p>
              <p className="mt-4 text-[15px] font-semibold text-ink">We stay reachable</p>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Our WhatsApp line stays open for questions, order updates, and support after
                delivery.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line/70 bg-haze/40 py-20 md:py-28">
        <div className="container-shell">
          <ScrollReveal className="max-w-2xl">
            <p className="eyebrow mb-3">Our Promise</p>
            <h2 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
              What you can expect every time
            </h2>
          </ScrollReveal>
          <div className="mt-14">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-shell text-center">
          <ScrollReveal className="mx-auto max-w-xl">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">
              Questions before you buy?
            </h2>
            <p className="mt-3 text-[15px] text-steel">
              Our team is a WhatsApp message away.
            </p>
            <a
              href={whatsappLink("Hi Smile Wati iPhone 👋 I'd like to find out more about your iPhones.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 inline-flex"
            >
              WhatsApp Us
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
