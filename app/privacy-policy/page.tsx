import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-shell max-w-3xl">
        <p className="eyebrow mb-3">Legal</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-steel">Last updated: July 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-charcoal">
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Information we collect</h2>
            <p>
              When you place an order or contact us, we collect your name, phone number, email
              address, and delivery address so we can process your order and stay in touch about
              it.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">How we use your information</h2>
            <p>
              We use your details to fulfil orders, provide support, and send updates about your
              delivery. We do not sell your personal information to third parties.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">WhatsApp communication</h2>
            <p>
              If you contact us via WhatsApp, your number and message content are used solely to
              respond to your enquiry or order.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-base font-semibold text-ink">Your rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal information
              at any time by contacting us via the details on our Contact page.
            </p>
          </div>
        </div>

        <p className="mt-10 text-sm text-steel">
          Replace this placeholder policy with one reviewed against South Africa's POPIA
          requirements before launch.
        </p>
      </div>
    </section>
  );
}
