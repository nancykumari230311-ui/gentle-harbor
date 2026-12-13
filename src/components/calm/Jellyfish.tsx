import { Waves } from "lucide-react";
import { btn, btnOn } from "../styles";

function Jelly({ className, style }: { className: string; style: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <svg
        viewBox="0 0 60 90"
        className="size-full text-stim-foreground"
        style={{ animation: "jelly-pulse 5s ease-in-out infinite" }}
        aria-hidden
      >
        <path d="M6 34C6 16 17 6 30 6s24 10 24 28c-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0-4-4-8-4-12 0Z" fill="currentColor" opacity="0.55" />
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4">
          <path d="M16 38c-4 12 4 20 0 34" />
          <path d="M26 38c3 14-4 24 0 44" />
          <path d="M36 38c-3 14 4 22 0 40" />
          <path d="M45 38c4 12-4 20 0 32" />
        </g>
      </svg>
    </div>
  );
}

export function Jellyfish({ oceanOn, onToggleOcean }: { oceanOn: boolean; onToggleOcean: () => void }) {
  return (
    <section aria-label="Floating jellyfish" className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3">
      <div className="relative min-h-24 flex-1 overflow-hidden rounded-xl bg-stim">
        <Jelly
          className="top-[18%] left-[14%] h-[62%] w-[34%]"
          style={{ animation: "jelly-drift-a 22s ease-in-out infinite" }}
        />
        <Jelly
          className="top-[30%] left-[58%] h-[44%] w-[24%] opacity-70"
          style={{ animation: "jelly-drift-b 28s ease-in-out infinite" }}
        />
      </div>
      <button
        type="button"
        aria-pressed={oceanOn}
        className={`${oceanOn ? btnOn : btn} w-full`}
        onClick={onToggleOcean}
      >
        <Waves className="size-4 shrink-0" aria-hidden />
        Ocean sound
      </button>
    </section>
  );
}
