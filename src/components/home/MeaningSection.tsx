const parts = [
  { letter: "A", word: "Arif", desc: "A founder-led team you talk to directly." },
  { letter: "A", word: "AI", desc: "Smart tools built into how we work." },
  { letter: "A", word: "Automation", desc: "Less manual work, more time to sell." },
  { letter: "H", word: "Hub", desc: "Store, website, design and SEO in one place." },
];

/** The four boxes that spell out 3AH. Used on the homepage and the About page. */
export function MeaningBoxes() {
  return (
    <ul className="list-none grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {parts.map((p) => {
        const hub = p.letter === "H";
        return (
          <li key={p.word} className={hub ? "box box-navy p-5 md:p-6" : "box p-5 md:p-6"}>
            <span
              aria-hidden
              className="block font-display font-bold text-[56px] md:text-[72px] leading-none tracking-[-0.04em]"
              style={{ color: hub ? "#fff" : "var(--accent)" }}
            >
              {p.letter}
            </span>
            <h3 className="font-display text-xl font-semibold mt-4 mb-1">{p.word}</h3>
            <p className="box-text text-[15px] leading-snug">{p.desc}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default function MeaningSection() {
  return (
    <section className="section px-4" style={{ background: "var(--tint)" }}>
      <div className="page-wrap">
        <h2 className="home-h2 mb-7 md:mb-9">Three A&apos;s and a Hub. That&apos;s 3AH.</h2>
        <MeaningBoxes />
      </div>
    </section>
  );
}
