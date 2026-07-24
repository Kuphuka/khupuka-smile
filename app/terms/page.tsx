import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell max-w-3xl">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-steel">Last updated: July 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-charcoal">
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Orders</h2>
            <p>
              All orders are subject to stock availability. Prices listed are in South African
              Rand (ZAR) and may change without prior notice.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Devices</h2>
            <p>
              Every device sold is brand new and quality tested prior to dispatch. Specifications
              listed for each model reflect the manufacturer's published specifications.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Delivery</h2>
            <p>
              Delivery timeframes are estimates only. We are not liable for courier delays outside
              of our control.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Warranty</h2>
            <p>
              Warranty terms are provided at the time of purchase and cover manufacturing defects
              only, not accidental damage or misuse.
            </p>
          </div>
        </div>

        <p className="mt-10 text-sm text-steel">
          Replace this placeholder with terms reviewed by a South African legal professional
          before launch.
        </p>
      </div>
    </section>
  );
}
