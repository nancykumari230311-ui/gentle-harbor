import { createFileRoute } from "@tanstack/react-router";
import { Waves } from "lucide-react";
import { Jellyfish } from "@/components/calm/Jellyfish";
import { Page } from "@/components/Page";
import { btn, btnOn } from "@/components/styles";
import { useCalm } from "@/lib/calm-context";

export const Route = createFileRoute("/calm/visual")({
  head: () => ({
    meta: [
      { title: "Visual Stim — Unblur" },
      { name: "description", content: "Slow floating jellyfish with an optional calm ocean sound." },
      { property: "og:title", content: "Visual Stim — Unblur" },
      { property: "og:description", content: "Slow floating jellyfish with a calm ocean sound." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VisualStim,
});

function VisualStim() {
  const calm = useCalm();
  const on = calm.active.includes("ocean");
  return (
    <Page
      back="/calm"
      backLabel="Calm Mode"
      title="Visual Stim"
      text="Watch them drift. Nothing to do."
    >
      <button
        type="button"
        aria-pressed={on}
        className={`${on ? btnOn : btn} w-full`}
        onClick={() => calm.toggleSound("ocean")}
      >
        <Waves className="size-5 shrink-0" aria-hidden />
        {on ? "Ocean sound is on" : "Play ocean sound"}
      </button>
      <Jellyfish />
    </Page>
  );
}
