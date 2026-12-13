import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Page } from "@/components/Page";
import { btnOn, selectBox, tile } from "@/components/styles";
import { HELPLINES } from "@/data/helplines";

export const Route = createFileRoute("/helplines")({
  head: () => ({
    meta: [
      { title: "Helplines — Unblur" },
      {
        name: "description",
        content:
          "Free crisis and mental health helplines for India, USA, UK, Canada and Australia, with one-tap calling.",
      },
      { property: "og:title", content: "Helplines — Unblur" },
      { property: "og:description", content: "Free crisis lines in five countries. One tap to call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Helplines,
});

function Helplines() {
  const [code, setCode] = useState("IN");

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const match = HELPLINES.find((h) => h.timeZones.test(zone));
    if (match) setCode(match.code);
  }, []);

  const line = HELPLINES.find((h) => h.code === code) ?? HELPLINES[0];
  if (!line) return null;

  return (
    <Page back="/" backLabel="Home" title="Helplines" text="Free to call. A real person answers.">
      <label className="mt-2 text-sm text-muted-foreground">
        Country
        <select
          className={`${selectBox} mt-1 min-h-14 text-lg`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        >
          {HELPLINES.map((h) => (
            <option key={h.code} value={h.code}>
              {h.country}
            </option>
          ))}
        </select>
      </label>

      <section aria-label="Selected helpline" className={`${tile} p-6`}>
        <p className="text-lg text-muted-foreground">{line.service}</p>
        <p className="mt-2 text-5xl font-semibold tracking-wide">{line.display}</p>
        <p className="mt-2 text-base text-muted-foreground">{line.note}</p>
        <a href={`tel:${line.tel}`} className={`${btnOn} mt-6 min-h-16 w-full text-xl`}>
          <Phone className="size-5 shrink-0" aria-hidden />
          Call Now
        </a>
      </section>
    </Page>
  );
}
