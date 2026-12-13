import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page } from "@/components/Page";
import { STRUGGLES } from "@/data/cards";

export const Route = createFileRoute("/cards/")({
  head: () => ({
    meta: [
      { title: "Action Cards — Unblur" },
      {
        name: "description",
        content:
          "Pick what you are struggling with right now: time blindness, task paralysis, sensory overload or an emotional flood.",
      },
      { property: "og:title", content: "Action Cards — Unblur" },
      { property: "og:description", content: "Tiny four-line actions, sorted by what is hard right now." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CardsHub,
});

function CardsHub() {
  return (
    <Page back="/" backLabel="Home" title="What Do You Need Right Now?">
      <ul className="mt-2 space-y-4">
        {STRUGGLES.map((s) => (
          <li key={s.id}>
            <Link
              to="/cards/$struggle"
              params={{ struggle: s.id }}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card px-5 py-5 transition-colors hover:bg-muted"
            >
              <span className="min-w-0">
                <span className="block text-xl font-semibold">{s.name}</span>
                <span className="block text-base text-muted-foreground">({s.plain})</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
