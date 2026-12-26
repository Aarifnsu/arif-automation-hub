import Link from "next/link";

const checks = [
  { title: "Performance Analysis", desc: "Speed, Core Web Vitals & technical health check" },
  { title: "SEO Audit Report", desc: "Keyword rankings, on-page SEO & competitor gaps" },
  { title: "Growth Strategy", desc: "Custom recommendations & actionable roadmap" },
];

export default function FreeAuditSection() {
  return (
    <section className="px-4 py-14 md:py-20 text-white" style={{ background: "var(--navy-deep)" }}>
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-16 items-end">
          <h2 className="font-display text-[clamp(32px,4.6vw,54px)] font-bold leading-[1.08] tracking-[-0.02em] text-balance">
            Get Your Free Website Audit
          </h2>
          <p className="text-[17px] leading-relaxed text-[#c3d3e6]">
            Share your website details and our expert team will analyze your
            site&apos;s performance, SEO, and conversion potential — completely
            free. No strings attached.
          </p>
        </div>
        <ul className="list-none grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 mt-9 md:mt-12">
          {checks.map((c) => (
            <li key={c.title} className="pt-4 border-t-[3px] border-[#22b8e6]">
              <h3 className="font-display text-lg font-semibold mb-1">{c.title}</h3>
              <p className="text-[15px] text-[#c3d3e6]">{c.desc}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-3 mt-9 md:mt-12">
          <Link href="/free-audit" className="px-7 py-3.5 rounded-lg font-semibold no-underline text-center text-[#071a33] bg-[#4fd0f3] hover:bg-[#7fdff8] transition-colors">
            Get My Free Audit
          </Link>
          <Link href="/contact" className="px-7 py-3.5 rounded-lg font-semibold no-underline text-center text-white border border-white/35 hover:border-white transition-colors">
            Book a Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
