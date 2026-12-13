import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Breathing } from "@/components/calm/Breathing";
import { Helpline } from "@/components/calm/Helpline";
import { Jellyfish } from "@/components/calm/Jellyfish";
import { TouchSandbox } from "@/components/calm/TouchSandbox";
import { ListenButton } from "@/components/ListenButton";
import { btn, btnOn, tile } from "@/components/styles";
import { GROUNDING_STEPS } from "@/data/cards";
import { SoundEngine, type SoundId } from "@/lib/sound-engine";

export const Route = createFileRoute("/calm")({
  head: () => ({
    meta: [
      { title: "Calm Mode — Unblur" },
      {
        name: "description",
        content:
          "One quiet screen: guided breathing, a touch sandbox, gentle sounds, spoken grounding steps and free crisis helplines.",
      },
      { property: "og:title", content: "Calm Mode — Unblur" },
      {
        property: "og:description",
        content: "Breathing, soft sounds, grounding steps and helplines on one quiet screen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CalmMode,
});

const SOUNDS: { id: SoundId; label: string }[] = [
  { id: "rain", label: "Rain" },
  { id: "brown", label: "Brown Noise" },
  { id: "wind", label: "Soft Wind" },
];

function CalmMode() {
  const engine = useRef<SoundEngine | null>(null);
  const [soundAllowed, setSoundAllowed] = useState(false);
  const [active, setActive] = useState<SoundId[]>([]);
  const [volume, setVolume] = useState(50);
  const [hideVisuals, setHideVisuals] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHideVisuals(true);
    return () => engine.current?.stopAll();
  }, []);

  // Sound only ever starts from a tap on a sound button.
  const toggle = (id: SoundId) => {
    engine.current ??= new SoundEngine();
    const e = engine.current;
    e.setVolume(volume / 100);
    if (active.includes(id)) {
      e.stop(id);
      setActive(active.filter((a) => a !== id));
    } else {
      e.start(id);
      setActive([...active, id]);
      setSoundAllowed(true);
    }
  };

  return (
    <main className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col gap-2.5 px-3 py-3">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <Link to="/" className={`${btnOn} min-h-14 text-lg`}>
          <ArrowLeft className="size-5 shrink-0" aria-hidden />
          Exit — Back Home
        </Link>
        <button
          type="button"
          aria-pressed={hideVisuals}
          className={`${hideVisuals ? btnOn : btn} min-h-14`}
          onClick={() => setHideVisuals((h) => !h)}
        >
          {hideVisuals ? (
            <EyeOff className="size-4 shrink-0" aria-hidden />
          ) : (
            <Eye className="size-4 shrink-0" aria-hidden />
          )}
          Hide Visuals
        </button>
      </div>

      <div className={`grid gap-2.5 ${hideVisuals ? "" : "grid-cols-2"}`}>
        <Breathing />
        {!hideVisuals && (
          <Jellyfish oceanOn={active.includes("ocean")} onToggleOcean={() => toggle("ocean")} />
        )}
      </div>

      {!hideVisuals && <TouchSandbox />}

      <section aria-label="Soundboard" className={`${tile} p-3`}>
        {soundAllowed ? (
          <>
            <div className="grid grid-cols-3 gap-2">
              {SOUNDS.map((s) => {
                const on = active.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    className={`${on ? btnOn : btn} px-1 text-sm`}
                    onClick={() => toggle(s.id)}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
            <label className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-sm text-muted-foreground">
              Volume
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                className="h-8 w-full"
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  engine.current?.setVolume(v / 100);
                }}
              />
            </label>
          </>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 text-base">
              Play a soft sound? Nothing plays until you choose.
            </p>
            <button type="button" className={`${btn} px-4`} onClick={() => setSoundAllowed(true)}>
              Yes, show sounds
            </button>
          </div>
        )}
      </section>

      <ListenButton id="grounding" lines={GROUNDING_STEPS} label="Speak Grounding Steps" />

      <Helpline />
    </main>
  );
}
