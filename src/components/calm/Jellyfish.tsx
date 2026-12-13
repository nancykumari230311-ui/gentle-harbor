import type { CSSProperties } from "react";

function Jelly({
  className,
  drift,
  pulse,
  gradientId,
}: {
  className: string;
  drift: string;
  pulse: number;
  gradientId: string;
}) {
  const box: CSSProperties = { transformBox: "fill-box", transformOrigin: "50% 0%" };
  return (
    <div className={`absolute ${className}`} style={{ animation: drift }}>
      <svg viewBox="0 0 120 220" className="size-full overflow-visible" aria-hidden>
        <defs>
          <radialGradient id={gradientId} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="70%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.25" />
          </radialGradient>
        </defs>
        {/* trailing tentacles */}
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          style={{ ...box, animation: `jelly-sway ${pulse}s ease-in-out infinite` }}
        >
          <g strokeWidth="1.6" opacity="0.45">
            <path d="M22 74c-8 30 8 50 0 80s6 40 0 60" />
            <path d="M40 76c6 34-8 56 0 86s-4 34 0 52" />
            <path d="M80 76c-6 34 8 56 0 86s4 34 0 52" />
            <path d="M98 74c8 30-8 50 0 80s-6 40 0 60" />
          </g>
          <g strokeWidth="7" opacity="0.4">
            <path d="M52 76c-7 26 7 44 0 70s5 30 0 44" />
            <path d="M68 76c7 26-7 44 0 70s-5 30 0 44" />
          </g>
        </g>
        {/* bell */}
        <g
          style={{
            transformBox: "fill-box",
            transformOrigin: "50% 100%",
            animation: `jelly-pulse ${pulse}s ease-in-out infinite`,
          }}
        >
          <path
            d="M8 76C8 32 32 8 60 8s52 24 52 68q-13-11-26 0-13-11-26 0-13-11-26 0-13-11-26 0Z"
            fill={`url(#${gradientId})`}
          />
          <ellipse cx="60" cy="40" rx="26" ry="16" fill="currentColor" opacity="0.35" />
        </g>
      </svg>
    </div>
  );
}

/** Big, slow jellyfish that fill whatever space they are given. */
export function Jellyfish() {
  return (
    <section
      aria-label="Floating jellyfish"
      data-testid="jelly-tank"
      className="relative min-h-72 flex-1 overflow-hidden rounded-3xl border border-border bg-stim"
      style={{ containerType: "size" }}
    >
      <Jelly
        gradientId="jelly-grad-a"
        className="top-[40%] left-[4%] w-[46%] text-jelly-a"
        drift="jelly-drift-a 46s ease-in-out infinite"
        pulse={5}
      />
      <Jelly
        gradientId="jelly-grad-b"
        className="top-[4%] left-[54%] w-[38%] text-jelly-b opacity-85"
        drift="jelly-drift-b 58s ease-in-out infinite"
        pulse={6.5}
      />
      <Jelly
        gradientId="jelly-grad-c"
        className="top-[56%] left-[56%] w-[24%] text-jelly-c opacity-70"
        drift="jelly-drift-c 40s ease-in-out infinite"
        pulse={4.5}
      />
    </section>
  );
}
