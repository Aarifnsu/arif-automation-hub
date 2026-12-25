import Link from "next/link";
import Brand from "@/components/Brand";

export default function FinalCTA() {
  return (
    <section className="section px-4" style={{ background: "var(--bg-secondary)" }}>
      <div className="brand-panel max-w-[1280px] mx-auto rounded-3xl px-6 py-10 md:p-14 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-16 items-center">
        <Brand className="text-[96px] md:text-[168px]" />
        <div>
          <h2
            className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-[1.15] mb-4 text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            One name to remember for everything online.
          </h2>
          <p
            className="text-base md:text-[17px] leading-[1.7] mb-7 max-w-[600px]"
            style={{ color: "var(--text-secondary)" }}
          >
            Whether you need a new store, a website, better rankings, or a full
            digital makeover, bring it to 3AH.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white no-underline text-center"
            >
              Start Your Project →
            </Link>
            <Link
              href="/free-audit"
              className="btn-outline px-8 py-4 rounded-xl text-base font-semibold no-underline text-center"
            >
              Get Free Audit First
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
