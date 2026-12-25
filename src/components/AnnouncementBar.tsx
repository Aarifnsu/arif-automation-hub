import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div
      className="relative z-[100] px-4 py-2.5 text-white text-[13px] sm:text-sm"
      style={{ background: "linear-gradient(90deg, #1e40af, #0369a1)" }}
    >
      <div className="max-w-[1280px] mx-auto flex items-center justify-center gap-x-5 text-center">
        <span>
          <strong className="font-display font-bold">3AH</strong> is short for{" "}
          <strong className="font-semibold">Arif AI Automation Hub</strong>
        </span>
        <Link
          href="/free-audit"
          className="max-sm:hidden font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white"
        >
          Get a free audit
        </Link>
      </div>
    </div>
  );
}
