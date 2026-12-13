import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { btnOn } from "../styles";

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
    <section aria-label="Guided breathing" className="flex min-h-0 flex-1 flex-col items-center gap-5">
      <div className="flex min-h-60 w-full flex-1 items-center justify-center">
        <div className="flex size-60 shrink-0 items-center justify-center rounded-full border border-border bg-card">
          <div
            className="size-full rounded-full bg-primary"
            style={{
              transform: `scale(${big ? 1 : 0.4})`,
              opacity: big ? 0.9 : 0.55,
              transition: "transform 4s ease-in-out, opacity 4s ease-in-out",
            }}
          />
        </div>
      </div>
      <p className="min-h-9 text-2xl font-medium" aria-live="polite">
        {started ? `${PHASES[phase] ?? ""} · ${count}` : "Ready when you are"}
      </p>
      <button
        type="button"
        className={`${btnOn} min-h-14 w-full text-lg`}
        onClick={() => {
          setStarted(true);
          setRunning((r) => !r);
        }}
      >
        {running ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
        {running ? "Pause" : "Start"}
      </button>
    </section>
  );
}
