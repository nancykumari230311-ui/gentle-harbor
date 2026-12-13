import { useEffect, useRef, useState } from "react";

type Ripple = { x: number; y: number; born: number; hue: number };

const HUES = [195, 160, 275, 330, 40];
const LIFE = 2800;

/** Dragging a finger leaves slow, fading pastel ripples. */
export function TouchSandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripples = useRef<Ripple[]>([]);
  const frame = useRef(0);
  const last = useRef({ x: -99, y: -99, n: 0 });
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);

  const draw = () => {
    const canvas = canvasRef.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const now = performance.now();
    ripples.current = ripples.current.filter((r) => now - r.born < LIFE);
    g.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    for (const r of ripples.current) {
      const p = (now - r.born) / LIFE;
      const alpha = (1 - p) ** 2 * 0.6;
      g.beginPath();
      g.arc(r.x, r.y, 6 + p * 70, 0, Math.PI * 2);
      g.fillStyle = `hsla(${r.hue}, 60%, 84%, ${alpha * 0.18})`;
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = `hsla(${r.hue}, 60%, 84%, ${alpha})`;
      g.stroke();
    }
    frame.current = ripples.current.length > 0 ? requestAnimationFrame(draw) : 0;
  };

  const add = (e: React.PointerEvent<HTMLCanvasElement>, force: boolean) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const l = last.current;
    if (!force && Math.hypot(x - l.x, y - l.y) < 22) return;
    const n = l.n + 1;
    last.current = { x, y, n };
    ripples.current.push({ x, y, born: performance.now(), hue: HUES[n % HUES.length] ?? 195 });
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <section
      aria-label="Touch sandbox"
      className="relative min-h-24 flex-1 overflow-hidden rounded-2xl border border-border bg-stim"
    >
      <canvas
        ref={canvasRef}
        data-testid="touch-sandbox"
        className="absolute inset-0 size-full touch-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setTouched(true);
          add(e, true);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0 || e.pointerType === "touch") add(e, false);
        }}
      />
      {!touched && (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-base text-stim-foreground">
          Drag your finger here
        </p>
      )}
    </section>
  );
}
