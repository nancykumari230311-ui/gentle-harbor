import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { btn, btnOn } from "./styles";

const SECONDS = 120;
const DONE_MESSAGE = "Time to start work now — let's go!";

/** Soft two-note chime, generated in the browser; silent until the timer itself ends. */
function chime() {
  const Ctx = window.AudioContext ?? (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const now = ctx.currentTime;
  for (const [freq, at] of [
    [660, 0],
    [880, 0.18],
  ] as const) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, now + at);
    gain.gain.linearRampToValueAtTime(0.22, now + at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + at + 0.9);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + at);
    osc.stop(now + at + 1);
  }
  window.setTimeout(() => void ctx.close(), 1600);
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A quiet 2-minute countdown that ends with a chime and one plain nudge. */
export function MicroStepTimer() {
  const p = usePrefs();
  const [left, setLeft] = useState(SECONDS);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const leftRef = useRef(SECONDS);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      leftRef.current -= 1;
      if (leftRef.current <= 0) {
        window.clearInterval(t);
        setRunning(false);
        setDone(true);
        setLeft(0);
        chime();
        if (p.speakingId === null && "speechSynthesis" in window && !p.speechUnavailable) {
          // Read the nudge straight away; the person already opted into audio
          // if they used Listen, so no second confirmation is needed here.
          const u = new SpeechSynthesisUtterance(DONE_MESSAGE);
          u.rate = 0.82;
          u.pitch = 0.95;
          window.speechSynthesis.speak(u);
        }
      } else {
        setLeft(leftRef.current);
      }
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const start = () => {
    leftRef.current = SECONDS;
    setLeft(SECONDS);
    setDone(false);
    setRunning(true);
  };

  const mmss = clock(left);

  if (done) {
    return (
      <div
        role="status"
        className="flex min-h-12 flex-col items-center justify-center gap-3 rounded-xl border border-primary bg-primary px-4 py-4 text-center"
      >
        <p className="text-lg font-semibold text-primary-foreground">{DONE_MESSAGE}</p>
        <button type="button" className={`${btn} w-full`} onClick={start}>
          Again
        </button>
      </div>
    );
  }

  if (running) {
    return (
      <p
        role="timer"
        aria-live="off"
        className="flex min-h-12 items-center justify-center rounded-xl border border-primary bg-primary text-2xl font-semibold tabular-nums text-primary-foreground"
      >
        {mmss}
      </p>
    );
  }

  return (
    <div className="flex min-h-12 flex-col items-center justify-center gap-3">
      <button type="button" className={`${btnOn} w-full`} onClick={start}>
        Start 2-Min Micro-Step
      </button>
      {left < SECONDS && <p className="text-base text-muted-foreground">Paused at {mmss}. Ready when you are.</p>}
    </div>
  );
}
