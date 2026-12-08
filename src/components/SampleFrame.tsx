// Clearly labelled placeholder artwork. Never presented as client work.
const PALETTES = [["#343b1c", "#78803a", "#e8601a"], ["#10110d", "#4e5526", "#e8601a"], ["#4e5526", "#a7a397", "#f4f0e6"], ["#191a14", "#78803a", "#f4f0e6"]];
export function SampleFrame({ seed = 0, label = "Sample frame", className = "" }: { seed?: number; label?: string; className?: string }) {
  const [a, b, c] = PALETTES[seed % PALETTES.length];
  const id = `g${seed}`;
  return (
    <div className={`relative overflow-hidden ${className}`} role="img" aria-label={`${label} (placeholder)`}>
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
        <rect width="800" height="600" fill={`url(#${id})`} />
        <circle cx={200 + (seed % 3) * 190} cy={250 - (seed % 2) * 40} r="70" fill={c} opacity=".85" />
        <path d={`M0 430 Q200 ${360 + seed * 8} 400 420 T800 ${400 - seed * 6} V600 H0Z`} fill="#10110d" opacity=".55" />
        <path d={`M0 500 Q250 ${450 - seed * 6} 520 500 T800 480 V600 H0Z`} fill="#10110d" opacity=".8" />
      </svg>
      <span className="absolute left-3 top-3 bg-charcoal/80 text-ivory text-[0.62rem] tracking-[0.2em] uppercase px-2 py-1">Sample</span>
    </div>
  );
}
