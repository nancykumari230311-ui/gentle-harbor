import { usePrefs, type Font, type Theme } from "@/lib/prefs";
import { selectBox } from "./styles";

export function SensoryBar() {
  const { theme, font, setTheme, setFont } = usePrefs();
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 px-4 py-2">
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
          Font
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
      </div>
    </header>
  );
}
