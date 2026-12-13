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
import { SoundEngine, type SoundId } from "./sound-engine";

type Calm = {
  /** True once the person has agreed to see the sound choices. */
  soundAllowed: boolean;
  allowSound: () => void;
  active: SoundId[];
  toggleSound: (id: SoundId) => void;
  volume: number;
  setVolume: (v: number) => void;
  hideVisuals: boolean;
  setHideVisuals: (h: boolean) => void;
};

const CalmContext = createContext<Calm | null>(null);

/** Shared by every Calm Mode page, so sound keeps playing between them. */
export function CalmProvider({ children }: { children: ReactNode }) {
  const engine = useRef<SoundEngine | null>(null);
  const [soundAllowed, setSoundAllowed] = useState(false);
  const [active, setActive] = useState<SoundId[]>([]);
  const [volume, setVolumeState] = useState(50);
  const [hideVisuals, setHideVisuals] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHideVisuals(true);
    return () => engine.current?.stopAll();
  }, []);

  // Sound only ever starts from a tap on a sound button.
  const toggleSound = useCallback(
    (id: SoundId) => {
      engine.current ??= new SoundEngine();
      const e = engine.current;
      e.unlock();
      e.setVolume(volume / 100);
      setSoundAllowed(true);
      setActive((prev) => {
        if (prev.includes(id)) {
          e.stop(id);
          return prev.filter((a) => a !== id);
        }
        e.start(id);
        return [...prev, id];
      });
    },
    [volume],
  );

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    engine.current?.setVolume(v / 100);
  }, []);

  const allowSound = useCallback(() => setSoundAllowed(true), []);

  const value = useMemo<Calm>(
    () => ({
      soundAllowed,
      allowSound,
      active,
      toggleSound,
      volume,
      setVolume,
      hideVisuals,
      setHideVisuals,
    }),
    [soundAllowed, allowSound, active, toggleSound, volume, setVolume, hideVisuals],
  );

  return <CalmContext.Provider value={value}>{children}</CalmContext.Provider>;
}

export function useCalm() {
  const ctx = useContext(CalmContext);
  if (!ctx) throw new Error("useCalm must be used inside CalmProvider");
  return ctx;
}
