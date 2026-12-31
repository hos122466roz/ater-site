import type { ReactNode } from "react";

const gold = "var(--trail)";
const paper = "#f6ead2";
const ink = "#4a3216";
const deep = "#2b1d10";

// قاب مشترک: هاله‌ی نور، ستاره‌ها و سطح زیر
function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 250" className="h-full w-full" aria-hidden>
      <circle cx="100" cy="115" r="80" fill={gold} opacity="0.1" />
      <circle cx="100" cy="115" r="58" fill={gold} opacity="0.12" />
      <path d="M40 70v12M34 76h12M164 96v10M159 101h10M150 48v8M146 52h8" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="100" cy="212" rx="70" ry="9" fill="#000" opacity="0.25" />
      {children}
    </svg>
  );
}

export function ScanArt() {
  return (
    <Scene>
      <rect x="55" y="55" width="90" height="155" rx="16" fill={deep} stroke={gold} strokeWidth="4" />
      <rect x="64" y="72" width="72" height="118" rx="6" fill={paper} />
      <path d="M88 63h24" stroke={gold} strokeWidth="4" strokeLinecap="round" />
      <g fill="none" stroke={ink} strokeWidth="5">
        <path d="M75 100h16v16H75zM109 100h16v16h-16zM75 134h16v16H75z" />
      </g>
      <path d="M97 100h6v12h-6zM97 120h12v6H97zM115 124h10v6h-10zM99 134h8v8h-8zM111 138h6v12h-6zM121 144h6v6h-6zM78 123h12v5H78z" fill={ink} />
      <path className="motion-safe:animate-[art-scan_2.2s_ease-in-out_infinite]" d="M68 96h64" stroke="#e8590c" strokeWidth="3" strokeLinecap="round" />
    </Scene>
  );
}

export function FormArt() {
  return (
    <Scene>
      <rect x="48" y="62" width="100" height="148" rx="12" fill={paper} />
      <rect x="76" y="54" width="44" height="16" rx="7" fill={gold} />
      <circle cx="98" cy="98" r="15" fill={gold} />
      <circle cx="98" cy="93" r="5" fill={ink} />
      <path d="M88 108c2-12 18-12 20 0z" fill={ink} />
      <path d="M64 130h68M64 150h68M64 170h44" stroke={ink} strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
      <path d="M64 192h30" stroke={gold} strokeWidth="9" strokeLinecap="round" />
      <g transform="translate(138 164) rotate(40)">
        <rect x="-7" y="-52" width="14" height="56" rx="4" fill="#c2710c" />
        <path d="M-7 4h14L0 22z" fill={gold} />
        <path d="M-3 15h6L0 22z" fill={deep} />
      </g>
    </Scene>
  );
}

export function DoneArt() {
  return (
    <Scene>
      <rect x="52" y="120" width="96" height="88" rx="8" fill="#8c3b2a" />
      <rect x="44" y="100" width="112" height="28" rx="8" fill="#a94a35" />
      <path d="M91 100h18v108H91z" fill={gold} />
      <path d="M100 100C70 100 58 68 80 68c14 0 20 18 20 32zm0 0c30 0 42-32 20-32-14 0-20 18-20 32z" fill="none" stroke={gold} strokeWidth="8" strokeLinejoin="round" />
      <circle cx="146" cy="178" r="24" fill="#2f7a45" stroke={paper} strokeWidth="4" />
      <path d="M135 178l8 8 15-16" fill="none" stroke={paper} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </Scene>
  );
}

export function TrackArt() {
  return (
    <Scene>
      <path d="M58 190C58 150 150 170 140 125S60 110 70 80" fill="none" stroke={gold} strokeWidth="5" strokeDasharray="9 9" strokeLinecap="round" />
      <circle cx="58" cy="192" r="12" fill={gold} />
      <circle cx="140" cy="128" r="12" fill={gold} />
      <path d="M70 92C56 76 48 68 48 56a22 22 0 1 1 44 0c0 12-8 20-22 36z" fill="#c2410c" stroke={paper} strokeWidth="3" />
      <circle cx="70" cy="56" r="8" fill={paper} />
      <g className="motion-safe:animate-[art-float_2.6s_ease-in-out_infinite]">
        <rect x="100" y="164" width="52" height="40" rx="5" fill="#d99a4e" />
        <path d="M121 164h10v40h-10z" fill={paper} />
      </g>
    </Scene>
  );
}
