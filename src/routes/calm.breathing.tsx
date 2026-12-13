import { createFileRoute } from "@tanstack/react-router";
import { Breathing } from "@/components/calm/Breathing";
import { Page } from "@/components/Page";

const TEXT = "Breathe in for 4. Hold for 4. Breathe out for 4.";

export const Route = createFileRoute("/calm/breathing")({
  head: () => ({
    meta: [
      { title: "Breathing — Unblur" },
      { name: "description", content: "A slow 4-4-4 guided breathing circle with Start and Pause." },
      { property: "og:title", content: "Breathing — Unblur" },
      { property: "og:description", content: "A slow 4-4-4 guided breathing circle." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <Page
      back="/calm"
      backLabel="Calm Mode"
      title="Breathing"
      text={TEXT}
      listen={{ id: "breathing", lines: [TEXT, "Follow the circle. Go as slowly as you like."] }}
    >
      <Breathing />
    </Page>
  ),
});
