import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
};

/** Drag (mouse or touch) to wipe the grime away: the clean side grows as the handle moves right. */
export function BeforeAfter({ beforeSrc, afterSrc, beforeAlt, afterAlt }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [position, setPosition] = useState(38);

  function moveTo(clientX: number) {
    const el = frame.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (dragging.current) moveTo(event.clientX);
  }

  function onPointerUp() {
    dragging.current = false;
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === "ArrowLeft") setPosition((p) => Math.max(0, p - step));
    else if (event.key === "ArrowRight") setPosition((p) => Math.min(100, p + step));
    else if (event.key === "Home") setPosition(0);
    else if (event.key === "End") setPosition(100);
    else return;
    event.preventDefault();
  }

  return (
    <div
      ref={frame}
      data-testid="before-after"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-3xl border border-border bg-obsidian select-none sm:aspect-[16/9]"
    >
      <img
        src={afterSrc}
        alt={afterAlt}
        width={1792}
        height={1008}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover object-[62%_center]"
      />
      <img
        src={beforeSrc}
        alt={beforeAlt}
        width={1792}
        height={1008}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover object-[62%_center]"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      />
      <span className="tag glass-dark pointer-events-none absolute top-4 left-4 rounded-full px-3 py-1.5 text-obsidian-foreground">
        After
      </span>
      <span className="tag glass-dark pointer-events-none absolute top-4 right-4 rounded-full px-3 py-1.5 text-obsidian-foreground">
        Before
      </span>
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-card shadow-[0_0_24px_2px_var(--primary)]"
        style={{ left: `${position}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label="Drag to clean"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% cleaned`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-card bg-primary text-primary-foreground shadow-(--shadow-lift) focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-card"
        style={{ left: `${position}%` }}
      >
        <span aria-hidden="true" className="font-mono text-sm font-medium tracking-tighter">
          ‹ ›
        </span>
      </button>
    </div>
  );
}
