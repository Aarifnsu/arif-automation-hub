const features = [
  {
    title: "Lightning Fast Delivery",
    desc: "We don't waste time. Our streamlined process delivers your project faster without compromising quality.",
  },
  {
    title: "Results-Driven Approach",
    desc: "Every pixel, every line of code is designed to drive conversions, engagement, and real business growth.",
  },
  {
    title: "Dedicated Support",
    desc: "24/7 communication, regular updates, and a dedicated team that treats your business like their own.",
  },
  {
    title: "AI-First Thinking",
    desc: "We integrate AI tools from day one — smarter workflows, automated tasks, and data-driven decisions.",
  },
  {
    title: "Global Experience",
    desc: "Serving clients across USA, Canada, Europe, and Asia with localized understanding and global standards.",
  },
  {
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprises. Clear project scopes and honest pricing from the very first conversation.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="section px-4" style={{ background: "var(--tint)" }}>
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-8 lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <h2 className="home-h2">Why 3AH: Built Different. Deliver Better.</h2>
            <p className="home-lead mt-4">
              We combine technical expertise with creative thinking to deliver
              solutions that actually move the needle.
            </p>
          </div>
        </div>
        <dl style={{ borderTop: "3px solid var(--text-primary)" }}>
          {features.map((f) => (
            <div
              key={f.title}
              className="grid sm:grid-cols-[210px_1fr] gap-x-8 gap-y-1 py-5"
              style={{ borderBottom: "1px solid var(--line)" }}
            >
              <dt className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{f.title}</dt>
              <dd className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>{f.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
