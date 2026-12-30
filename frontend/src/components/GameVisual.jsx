// Unique symbolic visual banners for every browser game in The Curiosity Machine's Gaming Dimension.
// If the backend ever supplies a non-empty game.image_url, that image is rendered instead.

function TileGrid2048() {
  const tiles = [
    ['2', '#26214d', '#cbd5e1'],
    ['4', '#312863', '#e2e8f0'],
    ['16', '#5b3c99', '#f5f3ff'],
    ['32', '#6d28d9', '#f5f3ff'],
    ['64', '#7c3aed', '#ffffff'],
    ['128', '#2563eb', '#e0f2fe'],
    ['512', '#0284c7', '#e0f2fe'],
    ['2048', '#d97706', '#fef3c7'],
  ];
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.32),#0a0b1e_76%)]">
      <div className="grid grid-cols-4 gap-2 p-2.5 rounded-xl bg-[#0b0d21]/90 border border-violet-300/25 shadow-[0_0_32px_rgba(124,58,237,0.35)]">
        {tiles.map(([val, bg, fg]) => (
          <div
            key={val}
            className="w-11 h-11 rounded-lg flex items-center justify-center font-display text-xs font-bold border border-white/15"
            style={{
              background: val === '2048'
                ? 'linear-gradient(135deg, #f5d08a, #d97706)'
                : bg,
              color: val === '2048' ? '#1c1204' : fg,
              boxShadow: val === '2048' ? '0 0 18px rgba(244,201,107,0.65)' : undefined,
            }}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  );
}

function LittleAlchemyVisual() {
  const orbs = [
    { label: 'FIRE', color: '#f97316', pos: 'top-4 left-12' },
    { label: 'WATER', color: '#38bdf8', pos: 'top-4 right-12' },
    { label: 'EARTH', color: '#4ade80', pos: 'bottom-4 left-14' },
    { label: 'AIR', color: '#e9d5ff', pos: 'bottom-4 right-14' },
  ];
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.2),rgba(56,189,248,0.16)_42%,#0a0b1e_78%)]">
      <svg viewBox="0 0 240 140" className="absolute inset-0 w-full h-full opacity-45" aria-hidden="true">
        <line x1="70" y1="36" x2="120" y2="70" stroke="#f97316" strokeWidth="1.2" />
        <line x1="170" y1="36" x2="120" y2="70" stroke="#38bdf8" strokeWidth="1.2" />
        <line x1="76" y1="104" x2="120" y2="70" stroke="#4ade80" strokeWidth="1.2" />
        <line x1="164" y1="104" x2="120" y2="70" stroke="#e9d5ff" strokeWidth="1.2" />
      </svg>
      {orbs.map((o) => (
        <span
          key={o.label}
          className={`absolute ${o.pos} w-9 h-9 rounded-full flex items-center justify-center text-[7px] font-mono tracking-wider text-white border border-white/25`}
          style={{
            background: `radial-gradient(circle at 35% 30%, ${o.color}, #0b0d21 80%)`,
            boxShadow: `0 0 18px ${o.color}88`,
          }}
        >
          {o.label.slice(0, 3)}
        </span>
      ))}
      <div className="relative w-11 h-11 rounded-full bg-gradient-to-br from-amber-200 via-violet-400 to-sky-400 flex items-center justify-center shadow-[0_0_26px_rgba(196,181,253,0.75)]">
        <span className="font-display text-sm font-bold text-[#090b1d]">+</span>
      </div>
    </div>
  );
}

function SemantleVisual() {
  const bars = [
    ['98%', '#34d399', '0.98'],
    ['74%', '#38bdf8', '0.74'],
    ['52%', '#a78bfa', '0.52'],
    ['28%', '#64748b', '0.28'],
  ];
  return (
    <div className="relative flex flex-col justify-center gap-2.5 px-7 w-full h-full bg-[radial-gradient(ellipse_at_left,rgba(52,211,153,0.22),#090b1d_72%)]">
      {bars.map(([w, col, score]) => (
        <div key={score} className="flex items-center gap-3">
          <div className="flex-1 h-3 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: w, background: col, boxShadow: `0 0 12px ${col}` }} />
          </div>
          <span className="font-mono text-[10px] text-slate-200 w-8 text-right">{score}</span>
        </div>
      ))}
    </div>
  );
}

function TetrioVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.28),#080a1c_75%)]">
      <svg viewBox="0 0 220 130" className="w-48 h-28 drop-shadow-[0_0_16px_rgba(56,189,248,0.4)]" aria-hidden="true">
        {/* T piece */}
        <rect x="64" y="18" width="22" height="22" rx="4" fill="#a855f7" />
        <rect x="42" y="40" width="22" height="22" rx="4" fill="#a855f7" />
        <rect x="64" y="40" width="22" height="22" rx="4" fill="#c084fc" />
        <rect x="86" y="40" width="22" height="22" rx="4" fill="#a855f7" />
        {/* I piece */}
        <rect x="132" y="14" width="20" height="20" rx="4" fill="#22d3ee" />
        <rect x="132" y="34" width="20" height="20" rx="4" fill="#67e8f9" />
        <rect x="132" y="54" width="20" height="20" rx="4" fill="#22d3ee" />
        <rect x="132" y="74" width="20" height="20" rx="4" fill="#06b6d4" />
        {/* Bottom L/O stack */}
        <rect x="30" y="96" width="20" height="20" rx="4" fill="#facc15" />
        <rect x="50" y="96" width="20" height="20" rx="4" fill="#eab308" />
        <rect x="70" y="96" width="20" height="20" rx="4" fill="#f472b6" />
        <rect x="90" y="96" width="20" height="20" rx="4" fill="#ec4899" />
        <rect x="110" y="96" width="20" height="20" rx="4" fill="#34d399" />
        <rect x="154" y="96" width="20" height="20" rx="4" fill="#fb923c" />
        <rect x="174" y="96" width="20" height="20" rx="4" fill="#f97316" />
      </svg>
    </div>
  );
}

function SlitherVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.22),#070918_76%)] overflow-hidden">
      <svg viewBox="0 0 260 130" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="slitherGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
        </defs>
        <path
          d="M24 94 C64 20, 120 112, 166 44 C188 18, 212 40, 224 58"
          fill="none"
          stroke="url(#slitherGrad)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <circle cx="224" cy="58" r="10" fill="#86efac" />
        <circle cx="228" cy="55" r="2.2" fill="#070918" />
        <circle cx="228" cy="61" r="2.2" fill="#070918" />
        <circle cx="54" cy="34" r="4" fill="#f472b6" />
        <circle cx="108" cy="24" r="3.5" fill="#fde047" />
        <circle cx="146" cy="100" r="4" fill="#38bdf8" />
        <circle cx="204" cy="96" r="3.5" fill="#c084fc" />
      </svg>
    </div>
  );
}

function FlappyVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[linear-gradient(180deg,#111d42_0%,#0b1026_100%)] overflow-hidden">
      <div className="absolute left-12 top-0 w-9 h-12 rounded-b-lg bg-gradient-to-b from-emerald-600/80 to-emerald-400/90 border border-emerald-200/30 shadow-[0_0_16px_rgba(52,211,153,0.4)]" />
      <div className="absolute left-12 bottom-0 w-9 h-12 rounded-t-lg bg-gradient-to-t from-emerald-600/80 to-emerald-400/90 border border-emerald-200/30" />
      <div className="absolute right-12 top-0 w-9 h-16 rounded-b-lg bg-gradient-to-b from-emerald-600/70 to-emerald-400/80 border border-emerald-200/30" />
      <div className="absolute right-12 bottom-0 w-9 h-8 rounded-t-lg bg-gradient-to-t from-emerald-600/70 to-emerald-400/80 border border-emerald-200/30" />
      <div className="relative w-12 h-9 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 shadow-[0_0_24px_rgba(251,191,36,0.65)] flex items-center justify-end pr-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-white flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-slate-900" />
        </span>
        <span className="absolute -right-2 top-3 w-3.5 h-2 rounded-r-full bg-orange-600" />
        <span className="absolute left-1.5 top-3.5 w-4 h-3 rounded-full bg-amber-100/90 -rotate-12" />
      </div>
    </div>
  );
}

function WordleVisual() {
  const rows = [
    [['S', '#475569'], ['P', '#475569'], ['A', '#eab308'], ['C', '#475569'], ['E', '#22c55e']],
    [['M', '#475569'], ['A', '#22c55e'], ['G', '#22c55e'], ['I', '#22c55e'], ['C', '#22c55e']],
  ];
  return (
    <div className="relative flex flex-col items-center justify-center gap-2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.2),#090b1d_76%)]">
      {rows.map((row, rIdx) => (
        <div key={rIdx} className="flex gap-1.5">
          {row.map(([letter, bg], cIdx) => (
            <div
              key={`${rIdx}-${cIdx}`}
              className="w-9 h-9 rounded-md flex items-center justify-center font-display text-sm font-bold text-white border border-white/15"
              style={{ background: bg, boxShadow: bg === '#22c55e' ? '0 0 12px rgba(34,197,94,0.4)' : undefined }}
            >
              {letter}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function GeoGuessrVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.28),#080c21_75%)]">
      <div className="relative w-24 h-24 rounded-full border border-sky-300/45 bg-[radial-gradient(circle_at_35%_30%,#38bdf8_0%,#1e3a8a_62%,#080c21_100%)] shadow-[0_0_28px_rgba(56,189,248,0.45)] flex items-center justify-center">
        <div className="absolute inset-x-0 top-1/2 h-px bg-sky-200/35" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-sky-200/35" />
        <div className="w-10 h-24 rounded-full border border-sky-200/35" />
        <div className="absolute -top-2 right-2 w-6 h-6 rounded-full bg-rose-500 border-2 border-white shadow-[0_0_16px_rgba(244,63,94,0.8)] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}

function WikiGameVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(196,181,253,0.24),#090b1d_76%)]">
      <svg viewBox="0 0 240 120" className="w-56 h-28" aria-hidden="true">
        <path d="M40 72 Q95 22, 120 60 T200 44" fill="none" stroke="#c4b5fd" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="40" cy="72" r="16" fill="#312e81" stroke="#a78bfa" strokeWidth="2" />
        <circle cx="120" cy="60" r="11" fill="#4c1d95" stroke="#7dd3fc" strokeWidth="1.5" />
        <circle cx="200" cy="44" r="16" fill="#1e3a8a" stroke="#e6c27a" strokeWidth="2" />
        <text x="40" y="76" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="Cinzel, serif">W</text>
        <text x="200" y="48" textAnchor="middle" fill="#fde68a" fontSize="11" fontFamily="Cinzel, serif">★</text>
      </svg>
    </div>
  );
}

function ChessVisual({ accent = '#e6c27a', glyph = '♞' }) {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(circle_at_center,rgba(230,194,122,0.22),#090b1c_75%)] overflow-hidden">
      <div className="grid grid-cols-6 gap-0 opacity-30 rotate-12 scale-125">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="w-7 h-7"
            style={{ background: (Math.floor(i / 6) + i) % 2 === 0 ? accent : 'transparent' }}
          />
        ))}
      </div>
      <span
        className="absolute text-6xl select-none"
        style={{ color: accent, textShadow: `0 0 28px ${accent}99` }}
        aria-hidden="true"
      >
        {glyph}
      </span>
    </div>
  );
}

function InfiniteCraftVisual() {
  return (
    <div className="relative flex items-center justify-center gap-2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(167,139,250,0.28),#080a1c_76%)]">
      {['🔥', '+', '💧', '=', '💨'].map((sym, i) => (
        <span
          key={i}
          className={
            sym === '+' || sym === '='
              ? 'font-display text-sm text-slate-300'
              : 'px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xl shadow-[0_0_16px_rgba(167,139,250,0.3)]'
          }
        >
          {sym}
        </span>
      ))}
    </div>
  );
}

function SlowRoadsVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[linear-gradient(180deg,#2e1a47_0%,#5c2b63_48%,#090a1d_48%,#090a1d_100%)] overflow-hidden">
      <div className="absolute top-6 w-14 h-14 rounded-full bg-gradient-to-b from-amber-200 to-fuchsia-400 shadow-[0_0_32px_rgba(244,114,182,0.65)]" />
      <svg viewBox="0 0 260 120" className="absolute bottom-0 w-full h-16" aria-hidden="true">
        <polygon points="118,0 142,0 220,120 40,120" fill="#171934" />
        <line x1="130" y1="0" x2="130" y2="120" stroke="#e6c27a" strokeWidth="2.5" strokeDasharray="8 8" />
      </svg>
    </div>
  );
}

function SkribblVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(232,121,249,0.24),#090b1d_76%)]">
      <svg viewBox="0 0 220 120" className="w-48 h-24" aria-hidden="true">
        <path
          d="M25 84 C58 14, 98 110, 140 42 C164 12, 184 62, 198 34"
          fill="none"
          stroke="#e879f9"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="42" cy="96" r="7" fill="#38bdf8" />
        <circle cx="64" cy="96" r="7" fill="#facc15" />
        <circle cx="86" cy="96" r="7" fill="#4ade80" />
        <circle cx="108" cy="96" r="7" fill="#fb7185" />
      </svg>
    </div>
  );
}

function QuickDrawVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.22),#090b1d_76%)]">
      <svg viewBox="0 0 180 120" className="w-40 h-24" aria-hidden="true">
        <path
          d="M90 18 L103 48 L136 52 L110 74 L118 106 L90 88 L62 106 L70 74 L44 52 L77 48 Z"
          fill="none"
          stroke="#fde047"
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeDasharray="6 4"
        />
      </svg>
    </div>
  );
}

function DefaultGameVisual({ name }) {
  return (
    <div className="relative flex items-center justify-center w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(157,122,255,0.32),#090b1d_75%)]">
      <span className="font-display text-xl tracking-[0.18em] text-violet-100/90 uppercase px-4 text-center">
        {name}
      </span>
    </div>
  );
}

const VISUAL_MAP = {
  '2048': TileGrid2048,
  'Little Alchemy 2': LittleAlchemyVisual,
  Semantle: SemantleVisual,
  'TETR.IO': TetrioVisual,
  'Slither.io': SlitherVisual,
  'Flappy Bird': FlappyVisual,
  Wordle: WordleVisual,
  GeoGuessr: GeoGuessrVisual,
  'The Wiki Game': WikiGameVisual,
  Lichess: () => <ChessVisual accent="#e6c27a" glyph="♞" />,
  'Infinite Craft': InfiniteCraftVisual,
  'Chess.com': () => <ChessVisual accent="#4ade80" glyph="♛" />,
  'Slow Roads': SlowRoadsVisual,
  'Skribbl.io': SkribblVisual,
  'Quick, Draw!': QuickDrawVisual,
};

export default function GameVisual({ name, imageUrl }) {
  if (imageUrl) {
    return (
      <div className="relative w-full h-36 overflow-hidden border-b border-white/10">
        <img
          src={imageUrl}
          alt={`${name} preview`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const Visual = VISUAL_MAP[name];

  return (
    <div className="relative w-full h-36 overflow-hidden border-b border-violet-300/15 transition-transform duration-500 group-hover:brightness-110">
      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
        {Visual ? <Visual /> : <DefaultGameVisual name={name} />}
      </div>
    </div>
  );
}
