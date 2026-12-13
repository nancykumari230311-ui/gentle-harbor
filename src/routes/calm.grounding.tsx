import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/Page";
import { tile } from "@/components/styles";
import { GROUNDING_LINES, GROUNDING_STEPS } from "@/data/cards";

export const Route = createFileRoute("/calm/grounding")({
  head: () => ({
    meta: [
      { title: "Grounding Steps — Unblur" },
      { name: "description", content: "A four-step 5-4-3-2-1 grounding exercise you can read or hear aloud." },
      { property: "og:title", content: "Grounding Steps — Unblur" },
      { property: "og:description", content: "A four-step 5-4-3-2-1 grounding exercise, read aloud." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <Page
      back="/calm"
      backLabel="Calm Mode"
      title="Grounding Steps"
      text="5-4-3-2-1. Read it, or hear it."
      listen={{ id: "grounding", lines: GROUNDING_STEPS, label: "Speak Grounding Steps" }}
    >
      <ol className={`${tile} space-y-4 p-5 text-lg leading-snug`}>
        {GROUNDING_LINES.map((line, i) => (
          <li key={line} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2">
            <span className="text-muted-foreground">{i + 1}.</span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
    </Page>
  ),
});
