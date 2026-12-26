import MobileCarousel from "@/components/MobileCarousel";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "They transformed our outdated website into a high-converting Shopify store. Sales increased 200% in the first month. Absolutely incredible team!",
      initials: "JM",
      name: "James Mitchell",
      role: "CEO, TechVentures USA",
    },
    {
      quote:
        "The AI chatbot they built handles 80% of our customer queries automatically. Our support team can now focus on complex issues. Game changer!",
      initials: "SK",
      name: "Sarah Klein",
      role: "COO, Nordic Commerce",
    },
    {
      quote:
        "Professional, fast, and incredibly talented. They delivered our complete brand redesign and new website in just 3 weeks. Highly recommended!",
      initials: "RL",
      name: "Robert Lee",
      role: "Founder, CanadaFresh Co.",
    },
  ];

  return (
    <section
      className="section px-4"
      style={{
        background: "var(--page)",
        transition: "background 0.4s",
      }}
    >
      <div className="max-w-[1160px] mx-auto mb-8 md:mb-10">
        <h2 className="home-h2">What Our Clients Say</h2>
        <p className="home-lead mt-4 max-w-[640px]">
          Don&apos;t just take our word for it — hear from the businesses
          we&apos;ve helped grow.
        </p>
      </div>

      {/* Testimonials — auto-sliding carousel on mobile, grid on desktop */}
      <div className="max-w-[1160px] mx-auto">
      <MobileCarousel desktopClassName="grid-cols-2 lg:grid-cols-3 gap-4" autoScrollMs={3000}>
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="rounded-xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 h-full w-full"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--card-border)",
            }}
          >
            {/* Stars */}
            <div
              className="text-base mb-4 tracking-[2px]"
              style={{ color: "var(--neon-cyan)" }}
            >
              ★★★★★
            </div>

            <blockquote
              className="text-[16px] leading-[1.7] mb-5"
              style={{ color: "var(--text-secondary)" }}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-base text-white"
                style={{ background: "var(--gradient-blue)" }}
              >
                {t.initials}
              </div>
              <div>
                <div
                  className="font-semibold text-[15px]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {t.name}
                </div>
                <div
                  className="text-[13px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t.role}
                </div>
              </div>
            </div>
          </div>
        ))}
      </MobileCarousel>
      </div>
    </section>
  );
}
