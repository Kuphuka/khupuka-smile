import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Smile Wati iPhone via WhatsApp, email, or our contact form.",
};

const hours = [
  { day: "Monday – Friday", time: "08:00 – 18:00" },
  { day: "Saturday", time: "09:00 – 15:00" },
  { day: "Sunday", time: "Closed" },
];

export default function ContactPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
            Let's get you the right iPhone
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">
            Reach us however suits you best — WhatsApp is fastest, but email and the form work
            too.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-[1fr_1fr]">
          <ScrollReveal className="space-y-6">
            <div className="rounded-3xl border border-line/70 p-7">
              <p className="eyebrow mb-4">Direct Contact</p>
              <div className="space-y-4 text-sm">
                <a
                  href={whatsappLink("Hi Smile Wati iPhone 👋 I'd like to find out more about your iPhones.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-haze/60 px-5 py-4 transition-colors hover:bg-haze"
                >
                  <span>
                    <span className="block text-xs text-steel">WhatsApp</span>
                    <span className="font-medium text-ink">+27 73 387 4514</span>
                  </span>
                  <span className="text-ink">→</span>
                </a>
                <a
                  href="mailto:hello@smilewatiiphone.co.za"
                  className="flex items-center justify-between rounded-2xl bg-haze/60 px-5 py-4 transition-colors hover:bg-haze"
                >
                  <span>
                    <span className="block text-xs text-steel">Email</span>
                    <span className="font-medium text-ink">hello@smilewatiiphone.co.za</span>
                  </span>
                  <span className="text-ink">→</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-line/70 p-7">
              <p className="eyebrow mb-4">Business Hours</p>
              <ul className="space-y-3 text-sm">
                {hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-graphite">
                    <span>{h.day}</span>
                    <span className="font-medium text-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-line/70">
              <iframe
                title="Smile Wati iPhone location"
                src="https://www.google.com/maps?q=Johannesburg,South%20Africa&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="rounded-3xl border border-line/70 p-7 md:p-8">
            <p className="eyebrow mb-4">Send a Message</p>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
