import { useRef, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Mouse-tracking 3D tilt with a moving top-edge light and soft glare. Touch input is left flat. */
export function TiltCard({
  className,
  children,
  max = 7,
}: {
  className?: string;
  children: ReactNode;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-tilt=""
      className={cn(
        "group/tilt relative isolate overflow-hidden transition-transform duration-200 ease-out will-change-transform",
        className,
      )}
      style={{
        transform: "perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
      }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--card) 22%, transparent), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 z-20 h-px w-3/5 -translate-x-1/2 opacity-60 transition-opacity duration-300 group-hover/tilt:opacity-100"
        style={{
          left: "var(--mx, 50%)",
          backgroundImage:
            "linear-gradient(90deg, transparent, var(--card) 35%, var(--primary) 50%, var(--card) 65%, transparent)",
        }}
      />
    </div>
  );
}
