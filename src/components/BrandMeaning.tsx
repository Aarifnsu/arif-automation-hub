import Brand from "./Brand";

const parts = [
  { letter: "A", word: "Arif", desc: "A founder-led team you talk to directly." },
  { letter: "A", word: "AI", desc: "Smart tools built into how we work." },
  { letter: "A", word: "Automation", desc: "Less manual work, more time to sell." },
  { letter: "H", word: "Hub", desc: "Store, website, design and SEO in one place." },
];

/** Spells out what 3AH stands for. Used in the home hero and on the About page. */
export default function BrandMeaning() {
  return (
    <div
      className="brand-panel rounded-3xl p-6 sm:p-8 w-full"
      role="group"
      aria-label="3AH stands for Arif AI Automation Hub"
    >
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
        <Brand className="text-[84px] sm:text-[124px]" />
        <p
          className="text-sm text-right leading-snug pb-1 sm:pb-3"
          style={{ color: "var(--text-secondary)" }}
        >
          Say it
          <br />
          <strong style={{ color: "var(--text-primary)" }}>Triple-A Hub</strong>
        </p>
      </div>
      <ul className="list-none">
        {parts.map((p, i) => (
          <li
            key={p.word}
            className="brand-row flex items-center gap-4 py-3"
            style={{
              borderTop: "1px solid var(--card-border)",
              animationDelay: `${150 + i * 110}ms`,
            }}
          >
            <span
              className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center font-display text-xl font-bold"
              style={
                p.letter === "A"
                  ? { background: "var(--gradient-blue)", color: "#fff" }
                  : {
                      border: "1px solid var(--brand-silver)",
                      color: "var(--brand-silver)",
                    }
              }
            >
              {p.letter}
            </span>
            <span>
              <span
                className="block font-display text-lg font-semibold leading-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {p.word}
              </span>
              <span
                className="block text-sm leading-snug mt-0.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {p.desc}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
