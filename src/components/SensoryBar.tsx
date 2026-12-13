import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, HeartHandshake } from "lucide-react";
import { usePrefs, type Font, type Theme } from "@/lib/prefs";
import { selectBox } from "./styles";

const panic =
  "col-span-2 flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-primary px-3 text-center text-base leading-tight font-semibold sm:text-lg text-primary-foreground transition-opacity hover:opacity-90 sm:col-span-1";

export function SensoryBar() {
  const { theme, font, setTheme, setFont } = usePrefs();
  const inCalm = useLocation({ select: (l) => l.pathname.startsWith("/calm") });
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 items-end gap-x-3 gap-y-2 px-4 py-2 sm:grid-cols-[10rem_10rem_minmax(0,1fr)]">
        <label className="min-w-0 text-xs text-muted-foreground">
          Colour
          <select
            className={`${selectBox} mt-0.5 px-2 text-sm`}
            value={theme}
            onChange={(e) => setTheme(e.target.value as Theme)}
          >
            <option value="auto">Default</option>
            <option value="sage">Soft Sage</option>
            <option value="paper">Warm Paper</option>
            <option value="dark">Astigmatism Dark</option>
          </select>
        </label>
        <label className="min-w-0 text-xs text-muted-foreground">
          Text
          <select
            className={`${selectBox} mt-0.5 px-2 text-sm`}
            value={font}
            onChange={(e) => setFont(e.target.value as Font)}
          >
            <option value="sans">Clean Sans</option>
            <option value="dyslexia">Dyslexia Friendly</option>
            <option value="rounded">Soft Rounded</option>
          </select>
        </label>
        {inCalm ? (
          <Link to="/" className={panic}>
            <ArrowLeft className="size-5 shrink-0" aria-hidden />
            Exit Calm Mode
          </Link>
        ) : (
          <Link to="/calm" className={panic}>
            <HeartHandshake className="size-6 shrink-0" aria-hidden />
            I'm Overwhelmed — Open Calm Mode
          </Link>
        )}
      </div>
    </header>
  );
}
