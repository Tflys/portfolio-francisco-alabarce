import { useEffect, useMemo, useRef } from "react";

/**
 * CursorFX
 * - Movimiento con inercia (lerp)
 * - Glow + mezcla de color
 * - Ripple al click
 * - Estela corta (trail)
 * - Respeta prefers-reduced-motion y desactiva en dispositivos sin puntero "fine"
 */
export default function CursorFX() {
  const enabled = useMemo(() => {
    // Evita ejecutar en touch / stylus y respeta reduced-motion
    const fine = typeof window !== "undefined" && matchMedia("(pointer: fine)").matches;
    const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    return fine && !reduce;
  }, []);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const trailLen = 6;

  // posiciones
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);

  // historial para la estela
  const history = useRef<{ x: number; y: number }[]>(
    Array.from({ length: trailLen }, () => ({ x: 0, y: 0 }))
  );

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const loop = () => {
      // suavizado
      pos.current.x = lerp(pos.current.x, target.current.x, 0.15);
      pos.current.y = lerp(pos.current.y, target.current.y, 0.15);

      // actualiza historial para la estela (primero push, luego shift)
      history.current.push({ x: pos.current.x, y: pos.current.y });
      if (history.current.length > trailLen) history.current.shift();

      // núcleo
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 6}px, ${pos.current.y - 6}px)`;
      }

      // anillo
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${pos.current.x - 18}px, ${pos.current.y - 18}px)`;
      }

      // estela (usa frames más antiguos para efecto “ghost”)
      trailRefs.current.forEach((el, i) => {
        const idx = Math.max(0, history.current.length - 1 - i * 1); // distancia entre puntos
        const h = history.current[idx] ?? pos.current;
        const scale = 1 - i * 0.12;
        const opacity = 0.5 - i * 0.08;
        el.style.transform = `translate(${h.x - 10}px, ${h.y - 10}px) scale(${scale})`;
        el.style.opacity = `${Math.max(0, opacity)}`;
      });

      rafId.current = requestAnimationFrame(loop);
    };

    rafId.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [enabled, trailLen]);

  // ripple en click
  useEffect(() => {
    if (!enabled) return;

    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const ripple = document.createElement("span");
      ripple.style.position = "fixed";
      ripple.style.left = `${e.clientX - 12}px`;
      ripple.style.top = `${e.clientY - 12}px`;
      ripple.style.width = "24px";
      ripple.style.height = "24px";
      ripple.style.borderRadius = "9999px";
      ripple.style.pointerEvents = "none";
      ripple.style.background =
        "radial-gradient(circle, rgba(16,185,129,0.6) 0%, rgba(16,185,129,0.0) 70%)";
      ripple.style.mixBlendMode = "screen";
      ripple.style.filter = "blur(0.5px)";
      containerRef.current.appendChild(ripple);

      ripple.animate(
        [
          { transform: "scale(1)", opacity: 0.6 },
          { transform: "scale(2.2)", opacity: 0.25 },
          { transform: "scale(3.2)", opacity: 0 },
        ],
        { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      ).onfinish = () => ripple.remove();

      // pequeño “pop” del anillo
      if (ringRef.current) {
        ringRef.current.animate(
          [
            { transform: ringRef.current.style.transform + " scale(1)" },
            { transform: ringRef.current.style.transform + " scale(1.25)" },
            { transform: ringRef.current.style.transform + " scale(1)" },
          ],
          { duration: 300, easing: "ease-out" }
        );
      }
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      aria-hidden
    >
      {/* Estela */}
      {Array.from({ length: trailLen }).map((_, i) => (
        <div
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          className="absolute w-5 h-5 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(16,185,129,0.45), rgba(16,185,129,0.15) 60%, rgba(16,185,129,0) 70%)",
            mixBlendMode: "screen",
            filter: "drop-shadow(0 0 18px rgba(16,185,129,0.55))",
          }}
        />
      ))}

      {/* Núcleo */}
      <div
        ref={dotRef}
        className="absolute w-3 h-3 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, rgba(16,185,129,1), rgba(16,185,129,0.4) 60%, rgba(16,185,129,0) 70%)",
          mixBlendMode: "screen",
          filter: "drop-shadow(0 0 18px rgba(16,185,129,0.75))",
        }}
      />

      {/* Anillo */}
      <div
        ref={ringRef}
        className="absolute w-9 h-9 rounded-full"
        style={{
          border: "2px solid rgba(16,185,129,0.55)",
          boxShadow:
            "0 0 24px rgba(16,185,129,0.55), inset 0 0 24px rgba(16,185,129,0.25)",
          mixBlendMode: "screen",
          backdropFilter: "blur(1px)",
        }}
      />
    </div>
  );
}
