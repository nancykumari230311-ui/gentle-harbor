import { useEffect, useRef, useState } from "react";
import { btn, btnOn } from "@/components/styles";

type Tool = "stick" | "finger";
type Style = "smooth" | "rake";
type Pt = [number, number]; // normalised 0..1 so drawings survive resizes
type Stroke = { tool: Tool; draw: Style; size: number; pts: Pt[] };

const KEY = "unblur-sand-strokes-v1";
const MAX_PTS = 700;
const MAX_STROKES = 400;

const SAND_TOP = "#e8d3a5";
const SAND_BOTTOM = "#c7a76e";

function paintSegment(
  g: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  s: { tool: Tool; draw: Style; size: number },
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const base = (s.tool === "stick" ? 3.4 : 11) * s.size;

  g.lineCap = "round";
  g.lineJoin = "round";

  const line = (offset: number, w: number, color: string, alpha = 1) => {
    g.globalAlpha = alpha;
    g.beginPath();
    g.moveTo(x0 + nx * offset, y0 + ny * offset);
    g.lineTo(x1 + nx * offset, y1 + ny * offset);
    g.lineWidth = w;
    g.strokeStyle = color;
    g.stroke();
  };

  if (s.draw === "rake") {
    const gap = base * 0.62;
    for (let i = -1; i <= 1; i++) {
      const off = i * gap;
      line(off, Math.max(1, base * 0.24), "rgba(94,72,40,0.85)");
      line(off, Math.max(0.5, base * 0.1), "rgba(64,48,26,0.9)");
      line(off - base * 0.3, 1.3, "rgba(250,236,200,0.85)", 0.7);
    }
  } else {
    line(0, base * 1.9, "rgba(96,74,42,0.16)", 1); // soft shaded halo
    line(0, base * 1.15, "rgba(90,68,38,0.5)", 1);
    line(0, base * 0.7, "rgba(72,53,28,0.85)", 1);
    line(0, base * 0.32, "rgba(54,39,20,0.9)", 1); // deep trough
    // raised sunlit ridges on both sides
    line(base * 0.62, Math.max(1, base * 0.16), "rgba(248,234,196,0.9)", 0.85);
    line(-base * 0.62, Math.max(1, base * 0.16), "rgba(248,234,196,0.9)", 0.85);
    line(base * 0.95, 1, "rgba(252,242,214,0.8)", 0.5);
    line(-base * 0.95, 1, "rgba(252,242,214,0.8)", 0.5);
  }
  g.globalAlpha = 1;

  // grains kicked out of the groove
  const grains = Math.min(22, Math.ceil(len / 5) * (s.tool === "finger" ? 2 : 1));
  for (let i = 0; i < grains; i++) {
    const t = Math.random();
    const side = Math.random() < 0.5 ? 1 : -1;
    const dist = base * (0.8 + Math.random() * 1.2);
    g.beginPath();
    g.arc(x0 + dx * t + nx * dist * side, y0 + dy * t + ny * dist * side, 0.4 + Math.random() * 1.2, 0, Math.PI * 2);
    g.fillStyle = Math.random() < 0.5 ? "rgba(250,238,206,0.8)" : "rgba(110,86,50,0.7)";
    g.fill();
  }
}

/** Tactile sand: drag a finger or stick through it; drawings persist across visits. */
export function TouchSandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textureRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<HTMLCanvasElement | null>(null);
  const strokeRef = useRef<Stroke | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const sweepRaf = useRef(0);
  const saveTimer = useRef<number | undefined>(undefined);
  const settingsRef = useRef({ tool: "stick" as Tool, draw: "smooth" as Style, size: 1 });
  const [tool, setTool] = useState<Tool>("stick");
  const [draw, setDraw] = useState<Style>("smooth");
  const [size, setSize] = useState(1);
  const [touched, setTouched] = useState(false);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    settingsRef.current = { tool, draw, size };
  }, [tool, draw, size]);

  // Saving serialises every stroke, so it only ever runs after a stroke ends —
  // never inside pointermove — and debounced so a flurry of taps costs one write.
  const save = () => {
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(strokesRef.current.slice(-MAX_STROKES)));
      } catch {
        // storage blocked: drawings just live for this visit
      }
    }, 500);
  };

  const render = () => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    const tex = textureRef.current;
    const d = drawingRef.current;
    if (!canvas || !g || !tex || !d) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(
      canvas.width / w,
      0,
      0,
      canvas.height / h,
      0,
      0,
    );
    g.drawImage(tex, 0, 0, w, h);
    g.drawImage(d, 0, 0, w, h);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          strokesRef.current = (parsed as Stroke[])
            .filter((s) => s && Array.isArray(s.pts) && s.pts.length > 1)
            .slice(-MAX_STROKES);
        }
      }
    } catch {
      // start with clean sand
    }

    const setup = () => {
      // Phones render every canvas pixel on the GPU: at dpr 3 a full-screen canvas
      // is millions of pixels per composited frame. Cap hard on mobile.
      const mobile = window.matchMedia("(pointer: coarse)").matches || Math.min(window.innerWidth, window.innerHeight) < 640;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const tex = document.createElement("canvas");
      tex.width = canvas.width;
      tex.height = canvas.height;
      const tg = tex.getContext("2d");
      if (tg) {
        tg.setTransform(dpr, 0, 0, dpr, 0, 0);
        const grad = tg.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, SAND_TOP);
        grad.addColorStop(1, SAND_BOTTOM);
        tg.fillStyle = grad;
        tg.fillRect(0, 0, w, h);
        const specks = Math.min(9000, Math.round((w * h) / 220));
        for (let i = 0; i < specks; i++) {
          tg.beginPath();
          tg.arc(Math.random() * w, Math.random() * h, 0.3 + Math.random() * 1.1, 0, Math.PI * 2);
          const r = Math.random();
          if (r < 0.5) tg.fillStyle = `rgba(120,94,54,${0.04 + Math.random() * 0.1})`;
          else if (r < 0.85) tg.fillStyle = `rgba(255,241,209,${0.04 + Math.random() * 0.1})`;
          else tg.fillStyle = `rgba(96,74,42,${0.05 + Math.random() * 0.08})`;
          tg.fill();
        }
      }
      textureRef.current = tex;

      const d = drawingRef.current ?? document.createElement("canvas");
      d.width = canvas.width;
      d.height = canvas.height;
      drawingRef.current = d;

      const dg = d.getContext("2d");
      if (dg) {
        dg.setTransform(1, 0, 0, 1, 0, 0);
        dg.clearRect(0, 0, d.width, d.height);
        dg.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const st of strokesRef.current) {
          const pts = st.pts.map(([x, y]) => [x * w, y * h] as Pt);
          for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1];
            const b = pts[i];
            paintSegment(dg, a[0], a[1], b[0], b[1], st);
          }
        }
      }
      render();
    };

    setup();
    // Mobile browsers fire resize for the URL bar sliding in and out; regenerating
    // the grain texture on each of those would stutter every scroll. Debounce it.
    let resizeTimer: number | undefined;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 200);
    });
    ro.observe(canvas);
    return () => {
      ro.disconnect();
      window.clearTimeout(resizeTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startSweep = () => {
    if (sweepRaf.current) return;
    strokeRef.current = null;
    setSweeping(true);
    const started = performance.now();
    const step = () => {
      const canvas = canvasRef.current;
      const g = canvas?.getContext("2d");
      const d = drawingRef.current;
      if (!canvas || !g || !d) return;
      const p = Math.min(1, (performance.now() - started) / 1400);
      const dg = d.getContext("2d");
      if (dg) {
        dg.save();
        dg.setTransform(1, 0, 0, 1, 0, 0);
        dg.clearRect(0, 0, d.width, p * d.height);
        dg.restore();
      }
      render();
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const fy = p * h;
      const foam = g.createLinearGradient(0, fy - 26, 0, fy + 8);
      foam.addColorStop(0, "rgba(255,248,228,0)");
      foam.addColorStop(0.7, "rgba(255,248,228,0.75)");
      foam.addColorStop(1, "rgba(255,248,228,0)");
      g.fillStyle = foam;
      g.fillRect(0, fy - 26, w, 34);
      if (p < 1) {
        sweepRaf.current = requestAnimationFrame(step);
      } else {
        sweepRaf.current = 0;
        setSweeping(false);
        strokesRef.current = [];
        save();
        render();
      }
    };
    sweepRaf.current = requestAnimationFrame(step);
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>): Pt => {
    const rect = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height];
  };

  const toCanvas = (p: Pt): Pt => {
    const canvas = canvasRef.current;
    return [p[0] * (canvas?.clientWidth ?? 0), p[1] * (canvas?.clientHeight ?? 0)];
  };

  // Each move paints the new segment onto both the persistent drawing layer and
  // the visible canvas directly. No full-canvas clear + recomposite per event:
  // that was clearing and redrawing the whole sand texture on every touchmove.
  const paintBoth = (a: Pt, b: Pt, s: { tool: Tool; draw: Style; size: number }) => {
    const g = canvasRef.current?.getContext("2d");
    const dg = drawingRef.current?.getContext("2d");
    if (dg) paintSegment(dg, a[0], a[1], b[0], b[1], s);
    if (g) paintSegment(g, a[0], a[1], b[0], b[1], s);
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (sweepRaf.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setTouched(true);
    const p = point(e);
    const c = toCanvas(p);
    strokeRef.current = { ...settingsRef.current, pts: [p] };
    paintBoth(c, [c[0] + 0.6, c[1] + 0.4], settingsRef.current);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = strokeRef.current;
    if (!st || (!e.buttons && e.pointerType !== "touch")) return;
    if (sweepRaf.current) return;
    const p = point(e);
    const lastP = st.pts[st.pts.length - 1];
    if (Math.hypot(p[0] - lastP[0], p[1] - lastP[1]) < 0.004) return;
    const prev = toCanvas(lastP);
    const cur = toCanvas(p);
    st.pts.push(p);
    if (st.pts.length > MAX_PTS) st.pts.shift();
    paintBoth(prev, cur, st);
  };

  const onUp = () => {
    const st = strokeRef.current;
    strokeRef.current = null;
    if (!st || st.pts.length < 2) return;
    strokesRef.current.push(st);
    if (strokesRef.current.length > MAX_STROKES) strokesRef.current.shift();
    save();
  };

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Drawing tip" className="flex gap-2">
          <button
            type="button"
            aria-pressed={tool === "stick"}
            className={tool === "stick" ? btnOn : btn}
            onClick={() => setTool("stick")}
          >
            Stick
          </button>
          <button
            type="button"
            aria-pressed={tool === "finger"}
            className={tool === "finger" ? btnOn : btn}
            onClick={() => setTool("finger")}
          >
            Finger
          </button>
        </div>
        <div role="group" aria-label="Groove style" className="flex gap-2">
          <button
            type="button"
            aria-pressed={draw === "smooth"}
            className={draw === "smooth" ? btnOn : btn}
            onClick={() => setDraw("smooth")}
          >
            Smooth
          </button>
          <button
            type="button"
            aria-pressed={draw === "rake"}
            className={draw === "rake" ? btnOn : btn}
            onClick={() => setDraw("rake")}
          >
            Rake
          </button>
        </div>
        <label className="flex min-h-12 flex-1 items-center gap-2 text-base">
          <span>Size</span>
          <input
            type="range"
            min={0.6}
            max={2.4}
            step={0.1}
            value={size}
            aria-label="Stick or finger size"
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-28"
          />
        </label>
        <button type="button" className={`${btn} ml-auto`} onClick={startSweep} disabled={sweeping}>
          {sweeping ? "The wave is passing…" : "Clear with a wave"}
        </button>
      </div>
      <section
        aria-label="Sand drawing"
        className="relative min-h-72 flex-1 overflow-hidden rounded-3xl border border-border"
      >
        <canvas
          ref={canvasRef}
          data-testid="touch-sandbox"
          className="absolute inset-0 size-full touch-none"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
        {!touched && (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-lg text-[#5c4726]">
            Drag a finger to draw in the sand
          </p>
        )}
      </section>
    </div>
  );
}
