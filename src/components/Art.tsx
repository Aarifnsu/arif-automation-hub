import type { ReactNode } from "react";

export type ArtKind = "store" | "flow" | "site" | "design" | "seo" | "app";

/* Colours come from the theme (--art-*), so every picture is light on the light
   theme and dark on the dark theme. */
const ink = "var(--art-ink)";
const panel = "var(--art-panel)";
const soft = "var(--art-soft)";
const mid = "var(--art-mid)";
const sky = "#22b8e6";
const blue = "#1f6fe0";

const Bar = ({ x, y, w, h = 7, c = mid }: { x: number; y: number; w: number; h?: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

const Window = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="12" fill={panel} stroke={ink} strokeWidth="4" />
    <path d={`M${x} ${y + 26}H${x + w}`} stroke={ink} strokeWidth="4" />
    {[14, 26, 38].map((d, i) => (
      <circle key={d} cx={x + d} cy={y + 14} r="4" fill={[sky, blue, mid][i]} />
    ))}
    {children}
  </>
);

const art: Record<ArtKind, ReactNode> = {
  store: (
    <>
      <Window x={62} y={44} w={276} h={212} />
      {/* awning */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${64 + i * 45.4} 72h45.4v24a22.7 18 0 0 1-45.4 0Z`} fill={i % 2 ? panel : i % 4 ? blue : sky} stroke={ink} strokeWidth="3" />
      ))}
      {[84, 162, 240].map((x) => (
        <g key={x}>
          <rect x={x} y="132" width="68" height="72" rx="8" fill={soft} />
          <Bar x={x} y={213} w={46} c={ink} />
          <Bar x={x} y={228} w={30} />
        </g>
      ))}
      {/* bottle, jar, tube */}
      <path d="M112 146h12v10h-12zM106 156h24a5 5 0 0 1 5 5v30h-34v-30a5 5 0 0 1 5-5Z" fill={sky} />
      <rect x="109" y="168" width="18" height="12" fill={panel} />
      <rect x="176" y="156" width="40" height="11" rx="3" fill={ink} />
      <path d="M179 167h34v18a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-6Z" fill={blue} />
      <path d="M261 144h26l-4 38h-18Z" fill={sky} />
      <rect x="265" y="182" width="18" height="10" rx="2" fill={ink} />
    </>
  ),
  flow: (
    <>
      <g stroke={ink} strokeWidth="4" fill="none">
        <path d="M104 150H148M252 150h30M282 150V88h14M282 150v62h14" />
      </g>
      <circle cx="126" cy="150" r="6" fill={sky} />
      <circle cx="282" cy="150" r="6" fill={sky} />
      <rect x="28" y="112" width="76" height="76" rx="14" fill={panel} stroke={ink} strokeWidth="4" />
      <path d="M50 140h32l3 32H47Z" fill={sky} />
      <path d="M57 140v-5a9 9 0 0 1 18 0v5" stroke={ink} strokeWidth="4" fill="none" />
      {/* assistant */}
      <path d="M200 98V84" stroke={ink} strokeWidth="4" />
      <circle cx="200" cy="79" r="7" fill={sky} />
      <rect x="148" y="98" width="104" height="104" rx="24" fill={blue} stroke={ink} strokeWidth="4" />
      <rect x="164" y="122" width="72" height="46" rx="18" fill="#fff" />
      <circle cx="185" cy="142" r="6" fill="#0a2342" />
      <circle cx="215" cy="142" r="6" fill="#0a2342" />
      <path d="M190 155q10 7 20 0" stroke="#0a2342" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="296" y="52" width="76" height="72" rx="14" fill={panel} stroke={ink} strokeWidth="4" />
      <path d="M314 74h40v28h-40Z" fill={soft} stroke={ink} strokeWidth="3.5" />
      <path d="m314 75 20 15 20-15" stroke={ink} strokeWidth="3.5" fill="none" />
      <rect x="296" y="176" width="76" height="72" rx="14" fill={panel} stroke={ink} strokeWidth="4" />
      <path d="M314 200h24v24h-24Z" fill={sky} />
      <path d="M338 207h11l7 9v8h-18Z" fill={ink} />
      <circle cx="323" cy="227" r="5.5" fill={panel} stroke={ink} strokeWidth="3.5" />
      <circle cx="346" cy="227" r="5.5" fill={panel} stroke={ink} strokeWidth="3.5" />
    </>
  ),
  site: (
    <>
      <Window x={62} y={44} w={276} h={212} />
      <Bar x={82} y={84} w={42} h={9} c={ink} />
      <Bar x={218} y={85} w={26} />
      <Bar x={252} y={85} w={26} />
      <rect x="288" y="80" width="32" height="16" rx="5" fill={blue} />
      <rect x="64" y="108" width="272" height="86" fill={soft} />
      <Bar x={82} y={126} w={92} h={11} c={ink} />
      <Bar x={82} y={145} w={70} h={11} c={ink} />
      <rect x="82" y="166" width="46" height="16" rx="5" fill={sky} />
      {/* skyline */}
      <path d="M214 194v-46h30v46ZM284 194v-34h30v34Z" fill={blue} />
      <path d="M244 194v-72h40v72Z" fill={ink} />
      {[134, 150, 166].map((y) => (
        <path key={y} d={`M252 ${y}h8v8h-8zM268 ${y}h8v8h-8z`} fill={sky} />
      ))}
      {[82, 164, 246].map((x) => (
        <g key={x}>
          <circle cx={x + 9} cy="217" r="9" fill={sky} />
          <Bar x={x + 24} y={209} w={40} c={ink} />
          <Bar x={x + 24} y={222} w={30} />
        </g>
      ))}
    </>
  ),
  design: (
    <>
      <rect x="66" y="50" width="204" height="200" rx="12" fill={panel} stroke={ink} strokeWidth="4" />
      <path d="M92 212 158 84h20l66 128h-34l-42-84-42 84Z" fill={sky} />
      <path d="M126 212q42-62 84 0Z" fill={blue} />
      <path d="M92 212 158 84M178 84l66 128" stroke={ink} strokeWidth="3" />
      {[[92, 212], [158, 84], [178, 84], [244, 212]].map(([x, y]) => (
        <rect key={`${x}`} x={x - 6} y={y - 6} width="12" height="12" fill={panel} stroke={ink} strokeWidth="3" />
      ))}
      <rect x="292" y="50" width="48" height="200" rx="12" fill={panel} stroke={ink} strokeWidth="4" />
      {[ink, blue, sky, mid].map((c, i) => (
        <circle key={c} cx="316" cy={80 + i * 46} r="14" fill={c} />
      ))}
    </>
  ),
  seo: (
    <>
      <rect x="60" y="46" width="280" height="50" rx="25" fill={panel} stroke={ink} strokeWidth="4" />
      <circle cx="90" cy="70" r="9" stroke={ink} strokeWidth="4" fill="none" />
      <path d="m97 77 8 8" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <Bar x={118} y={66} w={110} h={9} />
      <rect x="284" y="56" width="46" height="30" rx="15" fill={blue} />
      <rect x="60" y="116" width="280" height="140" rx="12" fill={panel} stroke={ink} strokeWidth="4" />
      {[34, 50, 44, 72, 92].map((h, i) => (
        <rect key={i} x={86 + i * 50} y={238 - h} width="30" height={h} rx="4" fill={i === 4 ? sky : i === 3 ? blue : mid} />
      ))}
      <path d="m100 188 50-20 50 8 50-30 44-16" stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <path d="m280 124 18 5-10 16" stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" fill="none" />
    </>
  ),
  app: (
    <>
      <rect x="92" y="40" width="112" height="220" rx="20" fill={panel} stroke={ink} strokeWidth="5" />
      <rect x="106" y="62" width="84" height="66" rx="8" fill={sky} />
      <path d="m106 128 28-32 20 20 12-12 24 24Z" fill={blue} />
      <Bar x={106} y={142} w={58} h={9} c={ink} />
      <Bar x={106} y={159} w={78} />
      <Bar x={106} y={173} w={64} />
      <rect x="106" y="202" width="84" height="28" rx="7" fill={ink} />
      <rect x="222" y="66" width="98" height="194" rx="18" fill={panel} stroke={ink} strokeWidth="5" />
      {[90, 128, 166, 204].map((y, i) => (
        <g key={y}>
          <rect x="236" y={y} width="26" height="26" rx="7" fill={[blue, sky, mid, blue][i]} />
          <Bar x={270} y={y + 4} w={36} c={ink} />
          <Bar x={270} y={y + 16} w={26} />
        </g>
      ))}
    </>
  ),
};

const byIcon: Record<string, ArtKind> = {
  "🛍️": "store",
  "👗": "store",
  "🤖": "flow",
  "⚙️": "flow",
  "💻": "site",
  "🌐": "site",
  "🚗": "site",
  "🎨": "design",
  "📊": "seo",
  "📱": "app",
};

export const artFor = (icon: string): ArtKind => byIcon[icon] ?? "store";

/** Decorative illustration. Fills its parent; the parent sets the size. */
export default function Art({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid meet"
      className={`block w-full h-full ${className}`}
      style={{ background: "var(--art-bg)" }}
      fill="none"
      aria-hidden
    >
      {art[kind]}
    </svg>
  );
}
