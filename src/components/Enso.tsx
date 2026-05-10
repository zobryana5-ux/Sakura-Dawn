import enso from "@/assets/enso.png";

export function Enso({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={enso}
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={`inline-block opacity-90 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
