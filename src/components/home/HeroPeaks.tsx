/** Three capital A shapes with circuit traces: the "3A" in 3AH, drawn as a backdrop. */
export default function HeroPeaks({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 540" className={className} aria-hidden fill="none">
      <path fillRule="evenodd" d="M0 540L102 190H148L250 540H200L172 444H78L50 540ZM88 410H162L125 283Z" fill="var(--peak-1)" />
      <path fillRule="evenodd" d="M350 540L452 190H498L600 540H550L522 444H428L400 540ZM438 410H512L475 283Z" fill="var(--peak-3)" />
      <path fillRule="evenodd" d="M110 540L268 8H332L490 540H416L379 414H221L184 540ZM232 380H368L300 149Z" fill="var(--peak-2)" />
      <g stroke="var(--peak-line)" strokeWidth="2.5">
        <path d="M125 190V128L163 90H205" />
        <path d="M475 190V140L441 106H395" />
        <path d="M22 420V330L46 306V262" />
        <path d="M578 420V312L552 286V240" />
      </g>
      <g fill="var(--page)" stroke="var(--peak-line)" strokeWidth="2.5">
        <circle cx="212" cy="90" r="7" />
        <circle cx="388" cy="106" r="7" />
        <circle cx="46" cy="255" r="7" />
        <circle cx="552" cy="233" r="7" />
      </g>
    </svg>
  );
}
