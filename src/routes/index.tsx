import { createFileRoute, Link } from "@tanstack/react-router";
import { ActionCards } from "@/components/ActionCards";
import { isStruggleId, type StruggleId } from "@/data/cards";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { need?: StruggleId } => {
    const need = search["need"];
    return isStruggleId(need) ? { need } : {};
  },
  head: () => ({
    meta: [
      { title: "Unblur — Zero clutter. Instant calm." },
      {
        name: "description",
        content:
          "A quiet space for neurodivergent minds: one-tap calm mode and four-line action cards for time blindness, task paralysis, sensory overload and emotional floods.",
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

function Home() {
  const { need } = Route.useSearch();
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 pt-10 pb-24 lg:grid lg:grid-cols-2 lg:items-start lg:gap-20 lg:pt-20">
      <section className="lg:sticky lg:top-32">
        <p className="text-base text-muted-foreground">Unblur</p>
        <h1 className="mt-4 text-4xl leading-tight font-semibold text-balance">
          Zero clutter. Instant calm.
        </h1>
        <Link
          to="/calm"
          className="mt-10 flex min-h-20 w-full items-center justify-center rounded-2xl bg-primary px-5 py-4 text-center text-xl font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          I'm Overwhelmed — Open Calm Mode
        </Link>
      </section>

      <div className="mt-20 lg:mt-0">
        <ActionCards need={need} />
      </div>
    </main>
  );
}
