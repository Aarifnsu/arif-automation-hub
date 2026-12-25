"use client";

import Link from "next/link";
import Image from "next/image";
import { serviceCards } from "@/data/services";
import MobileCarousel from "@/components/MobileCarousel";

const serviceImages: Record<string, string> = {
  "🛍️": "/images/shopify-complete-store-solution.webp",
  "🤖": "/images/ai-bot-task-automation-assistant.webp",
  "💻": "/images/custom-code-development-database.webp",
  "🎨": "/images/ui-ux-design-creative-tools.webp",
  "📊": "/images/seo-analytics-performance-dashboard.webp",
  "📱": "/images/shopify-mobile-app-integration.webp",
};

export default function ServicesSection() {
  return (
    <section
      className="section px-4"
      style={{
        background: "var(--bg-secondary)",
        transition: "background 0.4s",
      }}
    >
      {/* Section header */}
      <div className="text-center max-w-[800px] mx-auto section-head">
        <span
          className="inline-block text-[13px] uppercase tracking-[2px] font-semibold mb-3"
          style={{ color: "var(--neon-cyan)" }}
        >
          3AH Services
        </span>
        <h2
          className="font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.2] mb-4"
          style={{ color: "var(--text-primary)" }}
        >
          Everything You Need to{" "}
          <span className="gradient-text">Dominate Online</span>
        </h2>
        <p
          className="text-base leading-[1.7]"
          style={{ color: "var(--text-secondary)" }}
        >
          From custom Shopify stores to AI-powered automation, we deliver
          end-to-end digital solutions that transform your business.
        </p>
      </div>

      {/* Services — swipe carousel on mobile, 3 + 3 grid on desktop */}
      <div className="max-w-[1280px] mx-auto">
      <MobileCarousel autoScrollMs={3000} desktopClassName="grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group relative overflow-hidden rounded-[20px] p-6 md:p-8 no-underline transition-all duration-400 cursor-pointer h-full w-full"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--card-border)",
            }}
          >
            {card.badge && (
              <span
                className="absolute top-4 right-4 z-10 text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "#0c1a32", color: "#a5f3fc", border: "1px solid #1f3761" }}
              >
                {card.badge}
              </span>
            )}

            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
              style={{ background: "var(--gradient-blue)" }}
            />

            <div className="-mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 h-44 overflow-hidden">
              <Image
                src={serviceImages[card.icon] || "/images/arif-automation-hub-icon-transparent.webp"}
                alt=""
                width={640}
                height={360}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span
              className="block font-display text-sm font-semibold mb-1.5"
              style={{ color: "var(--neon-cyan)" }}
            >
              {card.brandName}
            </span>

            <h3
              className="font-display text-xl font-semibold mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {card.title}
            </h3>

            <p
              className="text-sm leading-[1.6] mb-4"
              style={{ color: "var(--text-secondary)" }}
            >
              {card.description}
            </p>

            <ul className="list-none mb-5">
              {card.features.map((f) => (
                <li
                  key={f}
                  className="text-[13px] py-1 flex items-center gap-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span style={{ color: "var(--neon-cyan)", fontSize: "12px" }}>
                    →
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <span
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-300 group-hover:gap-3"
              style={{ color: "var(--neon-cyan)" }}
            >
              Explore Services →
            </span>
          </Link>
        ))}
      </MobileCarousel>
      </div>
    </section>
  );
}
