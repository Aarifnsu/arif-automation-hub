"use client";

import { useState } from "react";

const colours = [
  { name: "Sky", shade: "#22b8e6", light: "#dff4fb" },
  { name: "Navy", shade: "#17427a", light: "#e3ebf6" },
  { name: "Silver", shade: "#a9b8ca", light: "#eef2f7" },
];

/** A small demo storefront. The colour swatches work, so visitors can try it. */
export default function StorePhone() {
  const [i, setI] = useState(0);
  const c = colours[i];
  return (
    <div
      role="group"
      aria-label="Demo Shopify store"
      className="w-[264px] rounded-[38px] p-[9px]"
      style={{ background: "#071a33", boxShadow: "0 28px 60px rgba(7, 26, 51, 0.28)" }}
    >
      <div className="rounded-[30px] overflow-hidden bg-white text-[#0a2342]">
        <div className="flex items-center justify-between px-4 h-[52px]">
          <span className="font-display font-semibold text-[15px]">Demo store</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
            <path d="M5 8h14l1 13H4L5 8Z" />
            <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" strokeLinecap="round" />
          </svg>
        </div>
        <div className="h-[208px] flex items-end justify-center transition-colors duration-300" style={{ background: c.light }}>
          <svg width="170" height="190" viewBox="0 0 170 190" aria-hidden>
            <path d="M60 14h50l28 66H32L60 14Z" fill={c.shade} style={{ transition: "fill .3s" }} />
            <path d="M44 80h82l8 20H36l8-20Z" fill="#fff" opacity=".75" />
            <rect x="81" y="80" width="8" height="84" fill="#0a2342" />
            <rect x="52" y="162" width="66" height="12" rx="6" fill="#0a2342" />
          </svg>
        </div>
        <div className="px-4 pt-3.5 pb-4">
          <div className="font-semibold text-[15px]">Table lamp, {c.name}</div>
          <div className="font-display font-bold text-xl mt-0.5">$48.00</div>
          <div className="flex gap-1 mt-1.5 -ml-1.5">
            {colours.map((o, n) => (
              <button
                key={o.name}
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show in ${o.name}`}
                aria-pressed={n === i}
                className="w-9 h-9 grid place-items-center bg-transparent border-none cursor-pointer rounded-full"
              >
                <span
                  className="w-6 h-6 rounded-full"
                  style={{
                    background: o.shade,
                    boxShadow: n === i ? "0 0 0 2px #fff, 0 0 0 4px #0a2342" : "none",
                  }}
                />
              </button>
            ))}
          </div>
          <div className="mt-2.5 rounded-lg h-11 grid place-items-center font-semibold text-[15px] text-white bg-[#0a2342]">
            Add to cart
          </div>
        </div>
      </div>
    </div>
  );
}
