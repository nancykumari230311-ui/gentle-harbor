import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Theme = "auto" | "sage" | "paper" | "dark";
export type Font = "sans" | "dyslexia" | "rounded";

export const THEME_KEY = "unblur-theme";
export const FONT_KEY = "unblur-font";

const THEMES: Theme[] = ["auto", "sage", "paper", "dark"];
const FONTS: Font[] = ["sans", "dyslexia", "rounded"];

type Prefs = {
  theme: Theme;
  font: Font;
  setTheme: (t: Theme) => void;
  setFont: (f: Font) => void;
  /** Id of the text being read aloud right now. */
  speakingId: string | null;
  /** Id of the text waiting for the person to agree to audio. */
  askingId: string | null;
  speechUnavailable: boolean;
  requestSpeak: (id: string, lines: string[]) => void;
  confirmSpeak: () => void;
  declineSpeak: () => void;
  stopSpeaking: () => void;
};

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("auto");
  const [font, setFontState] = useState<Font>("sans");
  const [voiceAllowed, setVoiceAllowed] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [asking, setAsking] = useState<{ id: string; lines: string[] } | null>(null);
  const [speechUnavailable, setSpeechUnavailable] = useState(false);
  const token = useRef(0);

  useEffect(() => {
    try {
      const t = localStorage.getItem(THEME_KEY) as Theme | null;
      const f = localStorage.getItem(FONT_KEY) as Font | null;
      if (t && THEMES.includes(t)) setThemeState(t);
      if (f && FONTS.includes(f)) setFontState(f);
    } catch {
      // storage blocked: keep defaults
    }
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    const root = document.documentElement;
    if (t === "auto") delete root.dataset["theme"];
    else root.dataset["theme"] = t;
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch {
      // ignore
    }
  }, []);

  const setFont = useCallback((f: Font) => {
    setFontState(f);
    const root = document.documentElement;
    if (f === "sans") delete root.dataset["font"];
    else root.dataset["font"] = f;
    try {
      localStorage.setItem(FONT_KEY, f);
    } catch {
      // ignore
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    token.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speakNow = useCallback((id: string, lines: string[]) => {
    if (!("speechSynthesis" in window)) {
      setSpeechUnavailable(true);
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const mine = ++token.current;
    setSpeakingId(id);
    const done = () => {
      if (token.current === mine) setSpeakingId(null);
    };
    lines.forEach((line, i) => {
      const u = new SpeechSynthesisUtterance(line);
      u.rate = 0.82;
      u.pitch = 0.95;
      u.volume = 0.9;
      if (i === lines.length - 1) u.onend = done;
      u.onerror = done;
      synth.speak(u);
    });
  }, []);

  const requestSpeak = useCallback(
    (id: string, lines: string[]) => {
      if (voiceAllowed) speakNow(id, lines);
      else setAsking({ id, lines });
    },
    [voiceAllowed, speakNow],
  );

  const confirmSpeak = useCallback(() => {
    if (!asking) return;
    setVoiceAllowed(true);
    setAsking(null);
    speakNow(asking.id, asking.lines);
  }, [asking, speakNow]);

  const declineSpeak = useCallback(() => setAsking(null), []);

  useEffect(() => stopSpeaking, [stopSpeaking]);

  const value = useMemo<Prefs>(
    () => ({
      theme,
      font,
      setTheme,
      setFont,
      speakingId,
      askingId: asking?.id ?? null,
      speechUnavailable,
      requestSpeak,
      confirmSpeak,
      declineSpeak,
      stopSpeaking,
    }),
    [
      theme,
      font,
      setTheme,
      setFont,
      speakingId,
      asking,
      speechUnavailable,
      requestSpeak,
      confirmSpeak,
      declineSpeak,
      stopSpeaking,
    ],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside PrefsProvider");
  return ctx;
}

/** Runs before first paint so a saved theme never flashes the wrong colours. */
export const PREFS_BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");var f=localStorage.getItem("${FONT_KEY}");if(t&&t!=="auto")d.dataset.theme=t;if(f&&f!=="sans")d.dataset.font=f;}catch(e){}document.documentElement.dataset.view=location.pathname.indexOf("/calm")===0?"calm":"home";})();`;
