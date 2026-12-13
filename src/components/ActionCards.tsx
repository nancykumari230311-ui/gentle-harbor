import { Link } from "@tanstack/react-router";
import { STRUGGLES, type StruggleId } from "@/data/cards";
import { ListenButton } from "./ListenButton";
import { tile } from "./styles";

export function ActionCards({ need }: { need: StruggleId | undefined }) {
  return (
    <section aria-labelledby="action-cards-title">
      <p className="text-sm tracking-wide text-muted-foreground uppercase">Action Cards</p>
      <h2 id="action-cards-title" className="mt-2 text-2xl font-semibold text-balance">
        What Do You Need Right Now?
      </h2>

      <ul className="mt-8 space-y-4">
        {STRUGGLES.map((s) => {
          const open = need === s.id;
          return (
            <li key={s.id}>
              <Link
                to="/"
                search={open ? {} : { need: s.id }}
                replace
                resetScroll={false}
                aria-expanded={open}
                className={`block rounded-2xl border px-5 py-4 text-left transition-colors ${
                  open
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted"
                }`}
              >
                <span className="block text-lg font-semibold">{s.name}</span>
                <span className={`block text-base ${open ? "" : "text-muted-foreground"}`}>
                  ({s.plain})
                </span>
              </Link>

              {open && (
                <div className="mt-4 space-y-4">
                  {s.cards.map((card) => (
                    <article key={card.id} className={`${tile} p-5`}>
                      <ol className="space-y-3 text-lg leading-snug">
                        {card.lines.map((line, i) => (
                          <li key={line} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2">
                            <span className="text-muted-foreground">{i + 1}.</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-5">
                        <ListenButton id={card.id} lines={card.lines} />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
