// The site mark: a small handheld Pokédex, with the name beside it.
const Logo = () => (
  <>
    <svg viewBox="0 0 40 44" className="h-10 w-9 shrink-0" aria-hidden="true">
      <rect x="1.5" y="1.5" width="37" height="41" rx="8" fill="#f5f5f5" stroke="#222224" strokeWidth="3" />
      <circle cx="12" cy="12" r="6.5" fill="#28aafd" stroke="#222224" strokeWidth="2" />
      <circle cx="10" cy="10" r="2" fill="#fff" />
      <circle cx="25" cy="9" r="2.2" fill="#ffcb05" />
      <circle cx="32" cy="9" r="2.2" fill="#51ae60" />
      <rect x="7" y="22" width="26" height="15" rx="3" fill="#222224" />
      <path d="M11 30h5l3-4 4 8 3-4h4" fill="none" stroke="#51ae60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="flex flex-col whitespace-nowrap leading-none">
      <span className="text-base min-[360px]:text-xl sm:text-2xl font-extrabold tracking-tight text-white">Pokédex</span>
      <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] min-[360px]:tracking-[0.35em] text-dex-yellow">Network</span>
    </span>
  </>
);

export default Logo;
