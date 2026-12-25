/** 3AH wordmark: "3A" in the brand gradient, "H" in silver. Size comes from className. */
export default function Brand({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-bold leading-none tracking-[-0.04em] whitespace-nowrap ${className}`}
    >
      <span className="gradient-text pr-[0.05em] -mr-[0.05em]">3A</span>
      <span style={{ color: "var(--brand-silver)" }}>H</span>
    </span>
  );
}
