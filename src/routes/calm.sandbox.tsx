import { createFileRoute } from "@tanstack/react-router";
import { TouchSandbox } from "@/components/calm/TouchSandbox";
import { Page } from "@/components/Page";

const TEXT = "Drag a finger slowly. Draw in the sand.";

export const Route = createFileRoute("/calm/sandbox")({
  head: () => ({
    meta: [
      { title: "Sandbox — Unblur" },
      { name: "description", content: "A tactile sand canvas: drag a finger or a stick and draw grooves that stay." },
      { property: "og:title", content: "Sandbox — Unblur" },
      { property: "og:description", content: "Draw in the sand with a finger or a stick. Drawings stay." },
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
