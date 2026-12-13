import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { HELPLINES } from "@/data/helplines";
import { btnOn, selectBox } from "../styles";

export function Helpline() {
  const [code, setCode] = useState("IN");

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const match = HELPLINES.find((h) => h.timeZones.test(zone));
    if (match) setCode(match.code);
  }, []);

  const line = HELPLINES.find((h) => h.code === code) ?? HELPLINES[0];
  if (!line) return null;

  return (
    <section aria-label="Crisis helpline">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <select
          aria-label="Country"
          className={`${selectBox} min-h-12`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        >
          {HELPLINES.map((h) => (
            <option key={h.code} value={h.code}>
              {h.country}
            </option>
          ))}
        </select>
        <a href={`tel:${line.tel}`} className={`${btnOn} px-5`}>
          <Phone className="size-4 shrink-0" aria-hidden />
          Call Now
        </a>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {line.service} · {line.display} · {line.note}
      </p>
    </section>
  );
}
