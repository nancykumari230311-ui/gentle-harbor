import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, EyeOff, Hand, ListChecks, Waves, Wind } from "lucide-react";
import { btn, btnOn, tile } from "@/components/styles";
import { useCalm } from "@/lib/calm-context";
import type { SoundId } from "@/lib/sound-engine";

export const Route = createFileRoute("/calm/")({
  head: () => ({
    meta: [
      { title: "Calm Mode — Unblur" },
      {
        name: "description",
        content:
          "Four quiet tools: guided breathing, floating jellyfish, a touch sandbox and spoken grounding steps, with gentle sounds.",
      },
      { property: "og:title", content: "Calm Mode — Unblur" },
      { property: "og:description", content: "Breathing, jellyfish, a touch sandbox and grounding steps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CalmHub,
});

const SOUNDS: { id: SoundId; label: string }[] = [
  { id: "rain", label: "Rain" },
  { id: "brown", label: "Brown Noise" },
  { id: "wind", label: "Soft Wind" },
];

const toolBox =
  "flex min-h-28 flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-card p-4 text-center text-xl font-semibold transition-colors hover:bg-muted";

function CalmHub() {
  const calm = useCalm();
  return (
    <main className="mx-auto flex min-h-0 w-full max-w-xl flex-1 flex-col gap-4 px-4 pt-4 pb-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h1 className="min-w-0 text-2xl font-semibold">Pick one. No rush.</h1>
        <button
          type="button"
          aria-pressed={calm.hideVisuals}
          className={`${calm.hideVisuals ? btnOn : btn} text-sm`}
          onClick={() => calm.setHideVisuals(!calm.hideVisuals)}
        >
          {calm.hideVisuals ? (
            <EyeOff className="size-4 shrink-0" aria-hidden />
          ) : (
            <Eye className="size-4 shrink-0" aria-hidden />
          )}
          Hide Visuals
        </button>
      </div>

      <nav aria-label="Calm tools" className="grid flex-1 auto-rows-fr grid-cols-2 gap-4">
        <Link to="/calm/breathing" className={toolBox}>
          <Wind className="size-9 text-primary" aria-hidden />
          Breathing
        </Link>
        {!calm.hideVisuals && (
          <Link to="/calm/visual" className={toolBox}>
            <Waves className="size-9 text-primary" aria-hidden />
            Visual Stim
          </Link>
        )}
        {!calm.hideVisuals && (
          <Link to="/calm/sandbox" className={toolBox}>
            <Hand className="size-9 text-primary" aria-hidden />
            Sandbox
          </Link>
        )}
        <Link to="/calm/grounding" className={toolBox}>
          <ListChecks className="size-9 text-primary" aria-hidden />
          Grounding Steps
        </Link>
      </nav>

      <section aria-label="Soundboard" className={`${tile} p-4`}>
        {calm.soundAllowed ? (
          <>
            <div className="grid grid-cols-3 gap-2">
              {SOUNDS.map((s) => {
                const on = calm.active.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={on}
                    className={`${on ? btnOn : btn} px-1 text-sm`}
                    onClick={() => calm.toggleSound(s.id)}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
            <label className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-sm text-muted-foreground">
              Volume
              <input
                type="range"
                min={0}
                max={100}
                value={calm.volume}
                className="h-8 w-full"
                onChange={(e) => calm.setVolume(Number(e.target.value))}
              />
            </label>
          </>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 text-base">Play a soft sound? Nothing plays until you choose.</p>
            <button type="button" className={`${btn} px-4`} onClick={calm.allowSound}>
              Yes, show sounds
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
