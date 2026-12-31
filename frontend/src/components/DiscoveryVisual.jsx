// Unique symbolic visual banners for every Experiment & Explore item in The Curiosity Machine.
// Prefers backend item.image_url whenever populated in the database.

function MusicLabVisual() {
  const heights = [36, 62, 48, 84, 58, 92, 46, 70, 38, 66];
  const colors = ['#f472b6', '#e879f9', '#c084fc', '#818cf8', '#38bdf8', '#34d399', '#facc15', '#fb923c', '#f472b6', '#a78bfa'];
  return (
    <div className="w-full h-full flex items-end justify-center gap-2 px-8 pb-5 bg-[radial-gradient(ellipse_at_bottom,rgba(232,121,249,0.24),#090b1d_76%)]">
      {heights.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-full opacity-90"
          style={{
            height: `${h}%`,
            background: `linear-gradient(180deg, ${colors[i]}, ${colors[i]}33)`,
            boxShadow: `0 0 12px ${colors[i]}88`,
          }}
        />
      ))}
    </div>
  );
}

function SandspielVisual() {
  return (
    <div className="relative w-full h-full bg-[#090b1d] overflow-hidden">
      <svg viewBox="0 0 280 140" className="w-full h-full" aria-hidden="true">
        <path d="M0 108 Q60 66 130 98 T280 86 L280 140 L0 140 Z" fill="#d97706" opacity="0.88" />
        <path d="M0 118 Q90 88 180 114 T280 104 L280 140 L0 140 Z" fill="#f59e0b" opacity="0.72" />
        <circle cx="96" cy="48" r="16" fill="#38bdf8" opacity="0.6" />
        <circle cx="192" cy="54" r="12" fill="#ef4444" opacity="0.75" />
        <circle cx="144" cy="36" r="8" fill="#4ade80" opacity="0.8" />
      </svg>
    </div>
  );
}

function WeaveSilkVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[#060814]">
      <svg viewBox="0 0 260 130" className="w-full h-full" aria-hidden="true">
        <g fill="none" strokeWidth="1.6" opacity="0.85">
          {[0, 30, 60, 90, 120, 150].map((rot) => (
            <ellipse
              key={rot}
              cx="130"
              cy="65"
              rx="86"
              ry="20"
              transform={`rotate(${rot} 130 65)`}
              stroke={rot % 60 === 0 ? '#67e8f9' : '#c084fc'}
            />
          ))}
        </g>
        <circle cx="130" cy="65" r="8" fill="#f5d0fe" />
      </svg>
    </div>
  );
}

function PatatapVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.22),#090b1d_76%)]">
      <div className="relative flex items-center justify-center">
        <span className="w-24 h-24 rounded-full border-2 border-cyan-300/70 absolute" />
        <span className="w-16 h-16 rounded-md rotate-45 border-2 border-fuchsia-400/80 absolute" />
        <span className="w-10 h-10 rounded-full bg-amber-300/85 shadow-[0_0_24px_rgba(252,211,77,0.75)]" />
      </div>
    </div>
  );
}

function FluidSimVisual() {
  return (
    <div
      className="w-full h-full"
      style={{
        background:
          'radial-gradient(ellipse 65% 80% at 28% 45%, rgba(232,121,249,0.78), transparent 62%), radial-gradient(ellipse 60% 70% at 72% 40%, rgba(56,189,248,0.82), transparent 60%), radial-gradient(ellipse 50% 60% at 52% 85%, rgba(52,211,153,0.68), transparent 60%), #070918',
      }}
    />
  );
}

function TeachableMachineVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.24),#080b1c_76%)]">
      <svg viewBox="0 0 240 120" className="w-48 h-24" aria-hidden="true">
        <line x1="56" y1="30" x2="120" y2="60" stroke="#67e8f9" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="56" y1="60" x2="120" y2="60" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="56" y1="90" x2="120" y2="60" stroke="#e879f9" strokeOpacity="0.6" strokeWidth="1.5" />
        <line x1="120" y1="60" x2="184" y2="42" stroke="#67e8f9" strokeOpacity="0.8" strokeWidth="1.8" />
        <line x1="120" y1="60" x2="184" y2="78" stroke="#facc15" strokeOpacity="0.7" strokeWidth="1.5" />
        {[30, 60, 90].map((y, i) => (
          <circle key={i} cx="56" cy={y} r="9" fill="#1e293b" stroke="#67e8f9" strokeWidth="2" />
        ))}
        <circle cx="120" cy="60" r="14" fill="#4c1d95" stroke="#c084fc" strokeWidth="2.5" />
        <circle cx="184" cy="42" r="9" fill="#0ea5e9" />
        <circle cx="184" cy="78" r="9" fill="#eab308" />
      </svg>
    </div>
  );
}

function SoftMurmurVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[linear-gradient(180deg,#0f172a_0%,#1e1b4b_100%)]">
      <svg viewBox="0 0 260 120" className="w-full h-full" aria-hidden="true">
        <path d="M0 72 Q65 40 130 72 T260 72" fill="none" stroke="#7dd3fc" strokeWidth="2.2" opacity="0.75" />
        <path d="M0 84 Q65 56 130 84 T260 84" fill="none" stroke="#a78bfa" strokeWidth="2" opacity="0.65" />
        <path d="M0 96 Q65 72 130 96 T260 96" fill="none" stroke="#5eead4" strokeWidth="1.6" opacity="0.55" />
        {[50, 92, 146, 200].map((x, i) => (
          <line key={i} x1={x} y1={18 + (i % 2) * 14} x2={x - 8} y2={44 + (i % 2) * 14} stroke="#bae6fd" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
        ))}
      </svg>
    </div>
  );
}

function AsteroidVisual() {
  return (
    <div className="relative w-full h-full bg-[radial-gradient(ellipse_at_70%_25%,rgba(249,115,22,0.52),rgba(124,58,237,0.22)_46%,#060814_78%)] overflow-hidden">
      <div className="absolute -bottom-10 left-8 w-44 h-24 rounded-full bg-gradient-to-t from-sky-900 to-sky-400/70 opacity-85" />
      <div className="absolute right-12 top-5 w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 via-orange-500 to-rose-700 shadow-[0_0_28px_rgba(249,115,22,0.85)]" />
      <div className="absolute right-2 top-1 w-24 h-1.5 -rotate-35 bg-gradient-to-l from-amber-200/80 to-transparent rounded-full" />
    </div>
  );
}

function EarthGlobeVisual({ accent = '#38bdf8', secondary = '#5eead4' }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.24),#060918_76%)]">
      <div
        className="relative w-24 h-24 rounded-full flex items-center justify-center border border-white/25"
        style={{
          background: `radial-gradient(circle at 34% 30%, ${secondary}, ${accent} 46%, #0f172a 86%)`,
          boxShadow: `0 0 32px ${accent}66`,
        }}
      >
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/30" />
        <div className="w-10 h-24 rounded-full border border-white/30" />
      </div>
    </div>
  );
}

function IncrediboxVisual() {
  const dots = ['#fb7185', '#fbbf24', '#34d399', '#38bdf8', '#c084fc'];
  return (
    <div className="w-full h-full flex items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,rgba(192,132,252,0.22),#090b1d_76%)]">
      {dots.map((c, i) => (
        <div
          key={c}
          className="w-7 rounded-full border border-white/25"
          style={{
            height: `${38 + (i % 3) * 18}px`,
            background: `linear-gradient(180deg, ${c}, ${c}44)`,
            boxShadow: `0 0 14px ${c}77`,
          }}
        />
      ))}
    </div>
  );
}

function DeepSeaVisual() {
  return (
    <div className="relative w-full h-full bg-[linear-gradient(180deg,#0ea5e9_0%,#0369a1_26%,#0b1e3b_64%,#030612_100%)] overflow-hidden">
      {/* Depth markers */}
      <div className="absolute left-4 inset-y-3 flex flex-col justify-between font-mono text-[8px] tracking-widest text-sky-100/75">
        <span>0m</span>
        <span>1000m</span>
        <span>4000m</span>
      </div>
      {/* Glowing deep-sea jellyfish */}
      <svg viewBox="0 0 120 120" className="absolute right-14 top-5 w-24 h-24 drop-shadow-[0_0_16px_rgba(103,232,249,0.7)]" aria-hidden="true">
        <path d="M26 54 C26 22, 94 22, 94 54 Z" fill="rgba(103,232,249,0.38)" stroke="#67e8f9" strokeWidth="2" />
        <path d="M40 54 Q34 74 42 96" fill="none" stroke="#67e8f9" strokeWidth="1.6" />
        <path d="M56 54 Q62 78 52 104" fill="none" stroke="#a5f3fc" strokeWidth="1.6" />
        <path d="M70 54 Q66 76 74 100" fill="none" stroke="#5eead4" strokeWidth="1.6" />
        <path d="M84 54 Q90 74 82 92" fill="none" stroke="#67e8f9" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function WindowSwapVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[linear-gradient(180deg,#1a1f3c_0%,#0c1024_100%)]">
      {/* Window pane overlooking twilight sky, crescent moon & warm city lights */}
      <div className="relative w-36 h-24 rounded-md border-[5px] border-slate-200/80 overflow-hidden shadow-[0_0_28px_rgba(125,211,252,0.28)] bg-[linear-gradient(180deg,#1e3a8a_0%,#4c1d95_56%,#0f172a_100%)]">
        {/* Moon */}
        <span className="absolute top-3 right-5 w-5 h-5 rounded-full bg-amber-100 shadow-[0_0_12px_#fde68a]" />
        {/* Skyline silhouettes */}
        <div className="absolute bottom-0 inset-x-0 h-8 flex items-end gap-1 px-1">
          <div className="w-4 h-5 bg-[#090b18]" />
          <div className="w-5 h-8 bg-[#090b18]" />
          <div className="w-4 h-6 bg-[#090b18]" />
          <div className="w-6 h-7 bg-[#090b18]" />
          <div className="w-5 h-5 bg-[#090b18]" />
          <div className="flex-1 h-6 bg-[#090b18]" />
        </div>
        {/* Cross mullions */}
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-slate-200/80" />
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-slate-200/80" />
      </div>
    </div>
  );
}

function RadioGardenVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.28),#06101b_76%)]">
      {/* Radio signal wave rings */}
      <span className="absolute w-32 h-32 rounded-full border border-emerald-400/25" />
      <span className="absolute w-40 h-40 rounded-full border border-emerald-400/15" />
      <div className="relative w-24 h-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,#10b981,#064e3b_70%,#040a14_100%)] border border-emerald-300/55 shadow-[0_0_32px_rgba(16,185,129,0.45)]">
        <span className="absolute top-6 left-7 w-2.5 h-2.5 rounded-full bg-lime-200 shadow-[0_0_12px_#bef264]" />
        <span className="absolute top-11 right-5 w-2 h-2 rounded-full bg-lime-300 shadow-[0_0_10px_#bef264]" />
        <span className="absolute bottom-6 left-11 w-2 h-2 rounded-full bg-emerald-200 shadow-[0_0_10px_#a7f3d0]" />
      </div>
      <span className="absolute bottom-3 left-4 font-mono text-[8px] tracking-widest uppercase text-emerald-300/85">
        ● LIVE FM
      </span>
    </div>
  );
}

function TrueSizeVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#081226] overflow-hidden">
      {/* Map grid lines */}
      <svg viewBox="0 0 280 130" className="w-full h-full opacity-25" aria-hidden="true">
        {[26, 52, 78, 104].map((y) => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="#7dd3fc" strokeWidth="1" />
        ))}
        {[56, 112, 168, 224].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="130" stroke="#7dd3fc" strokeWidth="1" />
        ))}
      </svg>
      {/* Overlapping dragged country silhouettes comparing scale */}
      <svg viewBox="0 0 180 100" className="absolute w-44 h-24" aria-hidden="true">
        <path d="M22 46 L52 24 L82 34 L76 68 L42 78 Z" fill="rgba(56,189,248,0.45)" stroke="#7dd3fc" strokeWidth="2" />
        <path d="M84 42 L114 20 L144 30 L138 64 L104 74 Z" fill="rgba(251,191,36,0.45)" stroke="#fde68a" strokeWidth="2" strokeDasharray="4 3" />
      </svg>
    </div>
  );
}

function ScaleUniverseVisual() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#060814] px-6">
      <div className="flex items-center justify-between w-full max-w-[230px]">
        <div className="flex flex-col items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
          <span className="font-mono text-[8px] text-cyan-200/80">ATOM</span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan-300/60 via-violet-300/60 to-amber-300/60 mx-2" />
        <div className="flex flex-col items-center gap-1.5">
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-300 to-indigo-600 shadow-[0_0_14px_rgba(56,189,248,0.6)]" />
          <span className="font-mono text-[8px] text-sky-200/80">EARTH</span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-violet-300/60 to-amber-300/60 mx-2" />
        <div className="flex flex-col items-center gap-1.5">
          <span className="w-11 h-11 rounded-full border-2 border-amber-200/70 bg-gradient-to-tr from-violet-700 to-amber-200/60 shadow-[0_0_20px_rgba(253,230,138,0.5)]" />
          <span className="font-mono text-[8px] text-amber-200/80">GALAXY</span>
        </div>
      </div>
    </div>
  );
}

function PointerPointerVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(125,211,252,0.2),#090c1c_75%)]">
      <div className="relative w-20 h-20 rounded-full border border-dashed border-sky-300/60 flex items-center justify-center">
        <span className="absolute -inset-2 rounded-full border border-sky-200/20" />
        {/* Crisp cursor pointer arrow */}
        <svg viewBox="0 0 28 28" className="w-7 h-7 ml-2 mt-2 drop-shadow-[0_0_12px_rgba(125,211,252,0.8)]" aria-hidden="true">
          <path d="M5 3 L23 13 L14 16 L11 25 Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}

function ZoomquiltVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#09081c] overflow-hidden">
      {[124, 96, 70, 48, 28, 12].map((s, i) => (
        <div
          key={s}
          className="absolute rounded-2xl border"
          style={{
            width: `${s}px`,
            height: `${s}px`,
            transform: `rotate(${i * 12}deg)`,
            borderColor: ['#c084fc', '#38bdf8', '#f472b6', '#fde68a', '#5eead4', '#ffffff'][i],
            background: `${['#5b21b6', '#0369a1', '#be185d', '#b45309', '#0f766e', '#ffffff'][i]}18`,
          }}
        />
      ))}
    </div>
  );
}

function ChronasVisual() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 px-7 bg-[radial-gradient(ellipse_at_center,rgba(230,194,122,0.26),#0d1020_76%)]">
      <div className="w-full h-1 rounded-full bg-amber-200/25 relative">
        <div className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-gradient-to-r from-amber-500 to-amber-200" />
        {[0, 38, 67, 100].map((pct) => (
          <span
            key={pct}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-amber-200 border border-[#0d1020] shadow-[0_0_10px_#fde68a]"
            style={{ left: `${pct}%` }}
          />
        ))}
      </div>
      <div className="w-full flex justify-between font-mono text-[8px] tracking-wider text-amber-200/80">
        <span>3000 BC</span>
        <span>500 AD</span>
        <span>1500</span>
        <span>2026</span>
      </div>
    </div>
  );
}

function PaperToiletVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top,rgba(196,181,253,0.24),#090b1d_76%)] overflow-hidden">
      <div className="relative flex flex-col items-center">
        <div className="w-20 h-9 rounded-full bg-gradient-to-b from-slate-100 to-slate-300 border border-white/60 shadow-lg flex items-center justify-center">
          <span className="w-6 h-3 rounded-full bg-slate-500/70" />
        </div>
        <div className="w-16 h-16 bg-gradient-to-b from-slate-100 to-slate-200/60 border-x border-slate-300/40 flex flex-col justify-evenly px-1">
          <div className="border-b border-dashed border-slate-400/70" />
          <div className="border-b border-dashed border-slate-400/70" />
        </div>
      </div>
    </div>
  );
}

function SpaceElevatorVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[linear-gradient(180deg,#050614_0%,#1e1b4b_46%,#0284c7_100%)]">
      <div className="w-1 h-full bg-gradient-to-b from-amber-200 via-sky-200 to-white/50 shadow-[0_0_16px_rgba(255,255,255,0.75)]" />
      <span className="absolute top-6 w-5 h-5 rounded-md bg-amber-300 shadow-[0_0_18px_rgba(252,211,77,0.85)]" />
      <div className="absolute right-4 inset-y-3 flex flex-col justify-between font-mono text-[8px] text-sky-100/80 text-right">
        <span>36,000 km</span>
        <span>100 km</span>
        <span>0 km</span>
      </div>
    </div>
  );
}

function DefaultDiscoveryVisual({ name, accent = '#67e8f9' }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center px-4"
      style={{
        background: `radial-gradient(ellipse at center, ${accent}33, #090b1d 76%)`,
      }}
    >
      <span className="font-display text-lg tracking-[0.18em] text-white/90 uppercase text-center">
        {name}
      </span>
    </div>
  );
}

const DISCOVERY_MAP = {
  // Experiments
  'Chrome Music Lab': MusicLabVisual,
  Sandspiel: SandspielVisual,
  'Weave Silk': WeaveSilkVisual,
  Patatap: PatatapVisual,
  'WebGL Fluid Simulation': FluidSimVisual,
  'Teachable Machine': TeachableMachineVisual,
  'A Soft Murmur': SoftMurmurVisual,
  'Asteroid Launcher': AsteroidVisual,
  'Earth Nullschool': () => <EarthGlobeVisual accent="#38bdf8" secondary="#34d399" />,
  Incredibox: IncrediboxVisual,
  // Explore
  'The Deep Sea': DeepSeaVisual,
  WindowSwap: WindowSwapVisual,
  'Radio Garden': RadioGardenVisual,
  'The True Size Of': TrueSizeVisual,
  'Scale of the Universe': ScaleUniverseVisual,
  'Pointer Pointer': PointerPointerVisual,
  Zoomquilt: ZoomquiltVisual,
  Chronas: ChronasVisual,
  'Paper Toilet': PaperToiletVisual,
  'Space Elevator': SpaceElevatorVisual,
};

export default function DiscoveryVisual({ name, imageUrl, accent }) {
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

  const Visual = DISCOVERY_MAP[name];

  return (
    <div className="relative w-full h-36 overflow-hidden border-b border-white/10">
      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
        {Visual ? <Visual /> : <DefaultDiscoveryVisual name={name} accent={accent} />}
      </div>
    </div>
  );
}
