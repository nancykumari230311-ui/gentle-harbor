import { useMemo } from "react";

type CSS = React.CSSProperties;

const TENTS = [
  "M30 106c-9 34 9 58 0 92s7 44 0 66",
  "M52 112c8 38-9 62 0 96s-5 40 0 60",
  "M76 114c-7 34 8 60 0 94s5 42 0 62",
  "M100 116c7 36-7 62 0 98s-4 40 0 58",
  "M124 114c-6 34 8 60 0 94s5 42 0 62",
  "M148 112c8 38-9 62 0 96s-5 40 0 60",
  "M170 106c9 34-9 58 0 92s-7 44 0 66",
];

const ARMS = ["M68 112c-6 30 6 52 0 82s4 34 0 50", "M132 112c6 30-6 52 0 82s-4 34 0 50"];

const BELL = "M10 112C10 42 48 10 100 10c52 0 90 32 90 102q-23-18-45 0-23-18-45 0-23-18-45 0-23-18-45 0Z";

function Jelly({
  className,
  drift,
  pulse,
  gradientId,
  glowId,
}: {
  className: string;
  drift: string;
  pulse: number;
  gradientId: string;
  glowId: string;
}) {
  const box: CSS = { transformBox: "fill-box", transformOrigin: "50% 0%" };
  return (
    <div className={`absolute ${className}`} style={{ animation: drift }}>
      <svg viewBox="0 0 200 320" className="size-full overflow-visible" aria-hidden>
        <defs>
          <radialGradient id={gradientId} cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
            <stop offset="55%" stopColor="currentColor" stopOpacity="0.45" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.12" />
          </radialGradient>
          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        {/* long thin tentacles, each swaying on its own clock */}
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          {TENTS.map((d, i) => (
            <path
              key={i}
              d={d}
              strokeWidth={1 + (i % 3) * 0.3}
              opacity={0.5}
              style={{
                ...box,
                animation: `tentacle-sway ${6 + (i % 3)}s ease-in-out ${-i * 0.7}s infinite`,
              }}
            />
          ))}
          {ARMS.map((d, i) => (
            <path
              key={`arm-${i}`}
              d={d}
              strokeWidth={5}
              opacity={0.28}
              filter={`url(#${glowId})`}
              style={{ ...box, animation: `tentacle-sway 8s ease-in-out ${-2 - i}s infinite` }}
            />
          ))}
        </g>
        {/* bell */}
        <g style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: `jelly-pulse ${pulse}s ease-in-out infinite` }}>
          <path d={BELL} fill="currentColor" opacity="0.4" filter={`url(#${glowId})`} />
          <path d={BELL} fill={`url(#${gradientId})`} />
          <path d={BELL} fill="none" stroke="rgba(240,252,255,0.85)" strokeWidth="1.6" />
          <ellipse cx="100" cy="56" rx="42" ry="20" fill="#ffffff" opacity="0.3" />
          <ellipse cx="100" cy="82" rx="55" ry="16" fill="currentColor" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
}

/** A Shinkai-style underwater scene: god rays, drifting plankton, glowing jellyfish. */
export function Jellyfish() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1.5 + Math.random() * 3,
        duration: 16 + Math.random() * 18,
        delay: -Math.random() * 30,
      })),
    [],
  );
  const rays = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        left: 6 + i * 18 + Math.random() * 6,
        width: 3 + Math.random() * 6,
        delay: -Math.random() * 9,
      })),
    [],
  );

  return (
    <section
      aria-label="Floating jellyfish"
      data-testid="jelly-tank"
      className="jelly-scene relative min-h-96 flex-1 overflow-hidden rounded-3xl border border-border"
      style={{ containerType: "size" }}
    >
      <div className="jelly-rays pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {rays.map((r) => (
          <span
            key={r.id}
            style={{ left: `${r.left}%`, width: `${r.width}%`, animationDelay: `${r.delay}s` }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute top-full rounded-full bg-cyan-100"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              opacity: 0,
              animation: `plankton-rise ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>
      <Jelly
        gradientId="jelly-grad-a"
        glowId="jelly-glow-a"
        className="top-[40%] left-[4%] w-[46%] text-jelly-a"
        drift="jelly-drift-a 46s ease-in-out infinite"
        pulse={5}
      />
      <Jelly
        gradientId="jelly-grad-b"
        glowId="jelly-glow-b"
        className="top-[4%] left-[54%] w-[38%] text-jelly-b opacity-85"
        drift="jelly-drift-b 58s ease-in-out infinite"
        pulse={6.5}
      />
      <Jelly
        gradientId="jelly-grad-c"
        glowId="jelly-glow-c"
        className="top-[56%] left-[56%] w-[24%] text-jelly-c opacity-70"
        drift="jelly-drift-c 40s ease-in-out infinite"
        pulse={4.5}
      />
    </section>
  );
}
