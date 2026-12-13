import { createFileRoute } from "@tanstack/react-router";
import { TouchSandbox } from "@/components/calm/TouchSandbox";
import { Page } from "@/components/Page";

const TEXT = "Drag a finger slowly. Watch the ripples fade.";

export const Route = createFileRoute("/calm/sandbox")({
  head: () => ({
    meta: [
      { title: "Sandbox — Unblur" },
      { name: "description", content: "A soothing touch canvas: drag a finger to make slow, fading pastel ripples." },
      { property: "og:title", content: "Sandbox — Unblur" },
      { property: "og:description", content: "Drag a finger to make slow, fading pastel ripples." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <Page
      back="/calm"
      backLabel="Calm Mode"
      title="Sandbox"
      text={TEXT}
      listen={{ id: "sandbox", lines: [TEXT] }}
    >
      <TouchSandbox />
    </Page>
  ),
});
