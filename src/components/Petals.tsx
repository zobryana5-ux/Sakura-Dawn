type Props = { count?: number; variant?: "fall" | "drift"; className?: string };

export function Petals({ count = 24, variant = "fall", className = "" }: Props) {
  const petals = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100;
    const size = 8 + Math.random() * 14;
    const dur = 9 + Math.random() * 12;
    const delay = -Math.random() * 14;
    const drift = (Math.random() - 0.5) * 220;
    return { left, size, dur, delay, drift, i };
  });
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p) => (
        <span
          key={p.i}
          className={`petal ${variant === "fall" ? "petal-fall" : "petal-drift"}`}
          style={{
            left: `${p.left}%`,
            top: 0,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            ["--drift" as never]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
