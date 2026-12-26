import Link from "next/link";
import Image from "next/image";
import { serviceCards } from "@/data/services";

export default function ServicesSection() {
  const [main, ...others] = serviceCards;
  return (
    <section className="section px-4" style={{ background: "var(--page)" }}>
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-[640px] mb-8 md:mb-10">
          <h2 className="home-h2">Everything You Need to Dominate Online</h2>
          <p className="home-lead mt-4">
            From custom Shopify stores to AI-powered automation, we deliver
            end-to-end digital solutions that transform your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href={main.href}
            className="box box-navy box-link md:col-span-2 lg:row-span-2 no-underline overflow-hidden flex flex-col"
          >
            <div className="p-6 md:p-8 md:pb-6">
              <span className="text-[15px] font-semibold text-[#5fd6f5]">{main.brandName}</span>
              <h3 className="font-display text-[28px] md:text-[34px] font-bold leading-tight mt-1 mb-3">{main.title}</h3>
              <p className="box-text max-w-[34rem]">{main.description}</p>
              <ul className="list-none grid sm:grid-cols-2 gap-x-8 mt-5">
                {main.features.map((f) => (
                  <li key={f} className="py-2.5 text-[15px] border-t border-white/15">{f}</li>
                ))}
              </ul>
              <span className="inline-block mt-4 font-semibold underline underline-offset-4 decoration-white/40">
                See Shopify services
              </span>
            </div>
            <div className="relative flex-1 min-h-[190px]">
              <Image
                src="/images/ecommerce-mobile-responsive-sales-growth.webp"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                className="object-cover object-right"
              />
            </div>
          </Link>

          {others.map((card) => (
            <Link key={card.title} href={card.href} className="box box-link p-6 no-underline flex flex-col">
              <span className="flex items-center justify-between gap-3">
                <span className="text-[15px] font-semibold" style={{ color: "var(--accent-text)" }}>{card.brandName}</span>
                {card.badge && (
                  <span
                    className="text-[13px] font-semibold px-2.5 py-0.5 rounded"
                    style={{ background: "var(--tint)", color: "var(--text-primary)" }}
                  >
                    Upcoming
                  </span>
                )}
              </span>
              <h3 className="font-display text-[21px] font-semibold leading-snug mt-1 mb-2">{card.title}</h3>
              <p className="box-text text-[15px] leading-relaxed">{card.description}</p>
              <p className="text-[14px] leading-relaxed mt-auto pt-4" style={{ color: "var(--text-muted)" }}>
                {card.features.join(", ")}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
