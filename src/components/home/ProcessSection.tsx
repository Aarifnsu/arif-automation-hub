const steps = [
  {
    title: "Discovery",
    desc: "We learn your business, goals, audience, and competitors to build the right strategy.",
  },
  {
    title: "Design",
    desc: "Pixel-perfect mockups and prototypes that bring your vision to life before writing a single line of code.",
  },
  {
    title: "Develop",
    desc: "Clean, optimized code built for speed, security, and scalability. Every feature tested thoroughly.",
  },
  {
    title: "Launch & Grow",
    desc: "Go live with confidence. Ongoing support, analytics, and optimization to keep growing.",
  },
];

export default function ProcessSection() {
  return (
    <section className="section px-4" style={{ background: "var(--tint)" }}>
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-8 lg:gap-16">
        <div>
          <h2 className="home-h2">From Idea to Launch in 4 Steps</h2>
          <p className="home-lead mt-4">A proven process that delivers results every time.</p>
        </div>
        <ol className="list-none">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[44px_1fr] gap-4 pb-7 last:pb-0">
              <span aria-hidden className="font-display text-[34px] font-bold leading-none" style={{ color: "var(--accent-text)" }}>
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{s.title}</h3>
                <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
