import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div
      className="relative z-[100] px-4 py-2.5 text-white text-[13px] sm:text-sm"
      style={{ background: "var(--navy-deep)" }}
    >
      <div className="page-wrap flex items-center justify-center gap-x-3 sm:gap-x-5 text-center">
        <span className="max-sm:hidden">
          <strong className="font-display font-bold">3AH</strong> builds Shopify
          stores, websites, brands and SEO that bring you customers.
        </span>
        <span className="sm:hidden">Shopify, websites, design and SEO.</span>
        <Link
          href="/free-audit"
          className="shrink-0 font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white"
        >
          <span className="max-sm:hidden">Get a free website audit</span>
          <span className="sm:hidden">Free audit</span>
        </Link>
      </div>
    </div>
  );
}
