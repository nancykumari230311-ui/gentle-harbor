import { Square, Volume2 } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { btn, btnOn } from "./styles";

/**
 * Reads lines aloud, but never by itself: the first tap asks, right here in
 * place (no pop-up), and only a "Yes" starts the voice.
 */
export function ListenButton({
  id,
  lines,
  label = "Listen",
}: {
  id: string;
  lines: string[];
  label?: string;
}) {
  const p = usePrefs();

  if (p.speechUnavailable) {
    return (
      <p className="flex min-h-12 items-center text-sm text-muted-foreground">
        Reading aloud isn't available in this browser.
      </p>
    );
  }

  if (p.askingId === id) {
    return (
      <div className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2">
        <span className="min-w-0 text-base">Read this aloud?</span>
        <button type="button" className={`${btnOn} px-5`} onClick={p.confirmSpeak}>
          Yes
        </button>
        <button type="button" className={`${btn} px-5`} onClick={p.declineSpeak}>
          No
        </button>
      </div>
    );
  }

  if (p.speakingId === id) {
    return (
      <button type="button" className={`${btnOn} w-full`} onClick={p.stopSpeaking}>
        <Square className="size-4 shrink-0" aria-hidden />
        Stop
      </button>
    );
  }

  return (
    <button type="button" className={`${btn} w-full`} onClick={() => p.requestSpeak(id, lines)}>
      <Volume2 className="size-5 shrink-0" aria-hidden />
      {label}
    </button>
  );
}
