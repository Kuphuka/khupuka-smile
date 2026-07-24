import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import FAQAccordion from "@/components/FAQAccordion";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about buying an iPhone from Smile Wati iPhone.",
};

export default function FAQPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow mb-3">FAQ</p>
          <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
            Frequently asked questions
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">
            Everything you need to know before ordering. Still unsure? Message us on WhatsApp and
            we'll answer personally.
          </p>
        </ScrollReveal>

        <div className="mt-12 max-w-3xl">
          <ScrollReveal>
            <FAQAccordion />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-10 rounded-3xl bg-haze/60 p-8 text-center">
            <p className="text-[15px] font-semibold text-ink">Didn't find your answer?</p>
            <p className="mt-2 text-sm text-steel">Our team responds fast on WhatsApp.</p>
            <a
              href={whatsappLink("Hi Smile Wati iPhone 👋 I have a question before ordering.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 inline-flex"
            >
              WhatsApp Us
            </a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
