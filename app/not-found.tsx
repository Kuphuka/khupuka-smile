import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center py-20">
      <div className="container-shell text-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          We couldn't find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] text-steel">
          The iPhone or page you're looking for may have moved. Browse the full shop or head back
          home.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Browse the Shop
          </Link>
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
