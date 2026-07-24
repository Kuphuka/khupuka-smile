import ScrollReveal from "./ScrollReveal";

const features = [
  {
    title: "Quality Tested Devices",
    description: "Every iPhone passes a full functional check before it ships to you.",
    icon: (
      <path d="M9 12.5l2 2 4-4.5M12 3l8 3v6c0 4.8-3.2 8.9-8 10-4.8-1.1-8-5.2-8-10V6l8-3z" />
    ),
  },
  {
    title: "Nationwide Delivery",
    description: "We deliver across all nine provinces, tracked door to door.",
    icon: <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7zM6.5 20a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 20a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />,
  },
  {
    title: "Affordable Prices",
    description: "Premium iPhones priced fairly, with no hidden costs.",
    icon: <path d="M12 2v20M17 6.5c0-1.9-2.2-3.5-5-3.5S7 4.6 7 6.5 9.2 10 12 10s5 1.6 5 3.5-2.2 3.5-5 3.5-5-1.6-5-3.5" />,
  },
  {
    title: "Trusted Customer Service",
    description: "A real team ready to answer questions before and after you buy.",
    icon: <path d="M20 12a8 8 0 10-3.4 6.5L20 20l-1.2-3.5A7.96 7.96 0 0020 12z" />,
  },
  {
    title: "Secure Payments",
    description: "Pay through trusted, protected payment methods every time.",
    icon: <path d="M4 10h16v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8zM4 10V7a2 2 0 012-2h12a2 2 0 012 2v3M8 15h.01" />,
  },
  {
    title: "Fast WhatsApp Support",
    description: "Message us and get a real reply, usually within minutes.",
    icon: <path d="M6 18l1.5-4A7.5 7.5 0 1112 19.5c-1.5 0-2.9-.4-4-1L6 19z" />,
  },
];

export default function WhyChooseUs() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f, i) => (
        <ScrollReveal key={f.title} delay={(i % 3) * 0.08}>
          <div className="h-full rounded-3xl border border-line/70 bg-white p-7 transition-shadow duration-500 hover:shadow-card">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-haze">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {f.icon}
              </svg>
            </div>
            <p className="text-[15px] font-semibold text-ink">{f.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-steel">{f.description}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
