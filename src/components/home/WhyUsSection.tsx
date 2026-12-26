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
      <div className="page-wrap">
        <div className="page-head mb-8 md:mb-10">
          <h2 className="home-h2">Why 3AH: Built Different. Deliver Better.</h2>
          <p className="home-lead mt-4 lg:mt-0">
            We combine technical expertise with creative thinking to deliver
            solutions that actually move the needle.
          </p>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-7 lg:gap-y-9">
          {features.map((f) => (
            <div key={f.title} className="pt-4" style={{ borderTop: "3px solid var(--text-primary)" }}>
              <dt className="font-display text-xl font-semibold mb-1.5" style={{ color: "var(--text-primary)" }}>{f.title}</dt>
              <dd className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>{f.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
