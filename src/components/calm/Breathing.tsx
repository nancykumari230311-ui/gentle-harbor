import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { btn, tile } from "../styles";

const PHASES = ["Breathe in", "Hold", "Breathe out"] as const;

/** 4-4-4 breathing: in for 4, hold for 4, out for 4. */
export function Breathing() {
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const phase = Math.floor(tick / 4) % 3;
  const count = (tick % 4) + 1;
  const big = started && phase !== 2;

  return (
    <section aria-label="Guided breathing" className={`${tile} flex flex-col items-center gap-2 p-3`}>
      <div className="flex size-24 items-center justify-center rounded-full border border-border">
        <div
          className="size-full rounded-full bg-primary"
          style={{
            transform: `scale(${big ? 1 : 0.45})`,
            opacity: big ? 0.9 : 0.55,
            transition: "transform 4s ease-in-out, opacity 4s ease-in-out",
          }}
        />
      </div>
      <p className="min-h-6 text-base" aria-live="polite">
        {started ? `${PHASES[phase] ?? ""} · ${count}` : "4 · 4 · 4 breathing"}
      </p>
      <button
        type="button"
        className={`${btn} w-full`}
        onClick={() => {
          setStarted(true);
          setRunning((r) => !r);
        }}
      >
        {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        {running ? "Pause" : "Start"}
      </button>
    </section>
  );
}
