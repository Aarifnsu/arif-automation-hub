import Link from "next/link";
import Brand from "@/components/Brand";
import BrandMeaning from "@/components/BrandMeaning";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden section-hero px-4"
      style={{ background: "var(--bg-primary)" }}
    >
      <div aria-hidden className="hero-backdrop absolute inset-0 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center relative z-10">
        <div>
          <p className="flex items-center gap-3 mb-5">
            <Brand className="text-3xl md:text-4xl" />
            <span
              className="text-sm md:text-base pl-3"
              style={{
                color: "var(--text-secondary)",
                borderLeft: "1px solid var(--card-border)",
              }}
            >
              Your Triple-A Hub for online growth
            </span>
          </p>

          <h1
            className="font-display text-[40px] md:text-6xl xl:text-[68px] font-bold leading-[1.05] tracking-[-0.03em] mb-5 md:mb-6 text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            Build. Automate.{" "}
            <span className="gradient-text">Scale your business.</span>
          </h1>

          <p
            className="text-base md:text-xl leading-relaxed mb-7 md:mb-9 max-w-xl"
            style={{ color: "var(--text-secondary)" }}
          >
            3AH designs Shopify stores that sell, builds fast websites, and
            connects them with AI and automation, for businesses worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white no-underline text-center"
            >
              Talk to 3AH →
            </Link>
            <Link
              href="/free-audit"
              className="btn-outline px-8 py-4 rounded-xl text-base font-semibold no-underline text-center"
            >
              Free Website Audit
            </Link>
          </div>
        </div>

        <div className="w-full max-w-[520px] mx-auto lg:mx-0 lg:justify-self-end">
          <BrandMeaning />
        </div>
      </div>
    </section>
  );
}
