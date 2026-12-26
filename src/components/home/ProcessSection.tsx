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
      <div className="page-wrap">
        <div className="page-head mb-8 md:mb-10">
          <h2 className="home-h2">From Idea to Launch in 4 Steps</h2>
          <p className="home-lead mt-4 lg:mt-0">A proven process that delivers results every time.</p>
        </div>
        <ol className="list-none grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="box p-5 md:p-6 max-sm:grid max-sm:grid-cols-[40px_1fr] max-sm:gap-x-3"
            >
              <span
                aria-hidden
                className="block font-display text-[34px] sm:text-[52px] font-bold leading-none sm:mb-4"
                style={{ color: "var(--accent)" }}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold mb-1">{s.title}</h3>
                <p className="box-text text-[15px] leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
