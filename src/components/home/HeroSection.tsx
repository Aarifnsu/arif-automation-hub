import Link from "next/link";
import HeroPeaks from "./HeroPeaks";
import StorePhone from "./StorePhone";

export default function HeroSection() {
  return (
    <section className="px-4 overflow-hidden" style={{ background: "var(--page)" }}>
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center pt-12 pb-14 md:pt-16 lg:pt-14 lg:pb-20">
        <div>
          <h1
            className="font-display text-[42px] md:text-6xl xl:text-[68px] font-bold leading-[1.06] tracking-[-0.03em] text-balance"
            style={{ color: "var(--text-primary)" }}
          >
            Build. Automate. Scale your business.
          </h1>
          <p
            className="text-[17px] md:text-xl leading-relaxed mt-5 md:mt-6 max-w-[34rem]"
            style={{ color: "var(--text-secondary)" }}
          >
            3AH designs Shopify stores that sell, builds fast websites, and
            connects them with AI and automation, for businesses worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link href="/contact" className="btn-primary px-7 py-3.5 rounded-lg font-semibold text-white no-underline text-center">
              Talk to 3AH
            </Link>
            <Link href="/free-audit" className="btn-outline px-7 py-3.5 rounded-lg font-semibold no-underline text-center">
              Free Website Audit
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[560px] flex justify-center pt-[13%]">
          <HeroPeaks className="absolute inset-x-0 bottom-0 w-full h-auto" />
          <div className="relative max-sm:[zoom:0.8]">
            <StorePhone />
          </div>
        </div>
      </div>
    </section>
  );
}
