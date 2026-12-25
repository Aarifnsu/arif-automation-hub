import Link from "next/link";
import Brand from "@/components/Brand";

export default function NotFound() {
  return (
    <section className="section-hero px-4 text-center">
      <Brand className="text-[88px]" />
      <h1
        className="font-display text-3xl md:text-4xl font-bold mt-6 mb-3"
        style={{ color: "var(--text-primary)" }}
      >
        This page doesn&apos;t exist
      </h1>
      <p className="mb-7" style={{ color: "var(--text-secondary)" }}>
        The link may be old or mistyped. Try our services or go back home.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/" className="btn-primary px-7 py-3.5 rounded-xl font-semibold text-white no-underline">
          Go to homepage
        </Link>
        <Link href="/services" className="btn-outline px-7 py-3.5 rounded-xl font-semibold no-underline">
          See services
        </Link>
      </div>
    </section>
  );
}
