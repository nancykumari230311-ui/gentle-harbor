import { createFileRoute } from "@tanstack/react-router";
import { ListenButton } from "@/components/ListenButton";
import { MicroStepTimer } from "@/components/MicroStepTimer";
import { Page } from "@/components/Page";
import { tile } from "@/components/styles";
import { STRUGGLES } from "@/data/cards";

export const Route = createFileRoute("/cards/$struggle")({
  head: ({ params }) => {
    const s = STRUGGLES.find((x) => x.id === params.struggle);
    const title = s ? `${s.name} — Unblur` : "Action Cards — Unblur";
    const description = s
      ? `Two tiny four-line action cards for ${s.name.toLowerCase()} (${s.plain}).`
      : "Tiny four-line actions for hard moments.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: StrugglePage,
});

function StrugglePage() {
  const { struggle } = Route.useParams();
  const s = STRUGGLES.find((x) => x.id === struggle);

  if (!s) {
    return <Page back="/cards" backLabel="Action Cards" title="That card isn't here." />;
  }

  return (
    <Page back="/cards" backLabel="Action Cards" title={s.name} text={`(${s.plain})`}>
      <div className="mt-2 space-y-5">
        {s.cards.map((card) => (
          <article key={card.id} className={`${tile} p-5`}>
            <ListenButton id={card.id} lines={card.lines} />
            <ol className="mt-5 space-y-3 text-lg leading-snug">
              {card.lines.map((line, i) => (
                <li key={line} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2">
                  <span className="text-muted-foreground">{i + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 border-t border-border pt-5">
              <MicroStepTimer />
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
