import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LayoutGrid, Phone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Unblur — Zero clutter. Instant calm." },
      {
        name: "description",
        content:
          "A quiet space for neurodivergent minds: one-tap calm mode, four-line action cards and free crisis helplines.",
      },
      { property: "og:title", content: "Unblur — Zero clutter. Instant calm." },
      {
        property: "og:description",
        content: "One-tap calm mode and tiny action cards for overwhelmed moments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

const box =
  "grid min-h-40 grid-cols-[minmax(0,1fr)_auto] items-end gap-4 rounded-3xl border border-border bg-card p-6 transition-colors hover:bg-muted";

function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 pt-10 pb-20">
      <p className="text-base text-muted-foreground">Unblur</p>
      <h1 className="mt-3 text-4xl leading-tight font-semibold text-balance">
        Zero clutter. Instant calm.
      </h1>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        <Link to="/cards" className={box}>
          <span className="min-w-0">
            <LayoutGrid className="size-8 text-primary" aria-hidden />
            <span className="mt-5 block text-2xl font-semibold">Action Cards</span>
            <span className="mt-1 block text-base text-muted-foreground">
              What do you need right now?
            </span>
          </span>
          <ArrowRight className="size-6 shrink-0 text-muted-foreground" aria-hidden />
        </Link>
        <Link to="/helplines" className={box}>
          <span className="min-w-0">
            <Phone className="size-8 text-primary" aria-hidden />
            <span className="mt-5 block text-2xl font-semibold">Helplines</span>
            <span className="mt-1 block text-base text-muted-foreground">
              Free crisis lines. One tap to call.
            </span>
          </span>
          <ArrowRight className="size-6 shrink-0 text-muted-foreground" aria-hidden />
        </Link>
      </div>
    </main>
  );
}
