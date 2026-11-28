/* Port of buildMarquee() from js/main.js.
   Auto-moves, pauses on hover/focus, drag or swipe to scroll, a drag swallows the click after it.
   Reduced motion: keeps moving at 0.35x speed (as the original does).
   children(isCopy) renders the items; the copy track is aria-hidden and its links are tabindex=-1. */
import { useEffect, useRef } from "react";
import { env } from "../lib/motion.js";

export default function Marquee({ id, className = "", speed = 60, followScroll = false, children }) {
  const el = useRef(null), inner = useRef(null), first = useRef(null);

  useEffect(() => {
    const root = el.current, track = first.current, mover = inner.current; // kept here: refs are cleared before this cleanup runs
    let x = 0, last = performance.now(), hover = false, drag = false, startX = 0, startOff = 0, moved = false, dir = 1, prevY = scrollY, raf = 0;
    const v = env().reduce ? speed * 0.35 : speed;
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); return () => t.removeEventListener(ev, fn, o); };
    const enter = () => (hover = true), leave = () => (hover = false);
    const off = [
      on(root, "mouseenter", enter), on(root, "mouseleave", leave),
      on(root, "focusin", enter), on(root, "focusout", leave),
      on(root, "pointerdown", (e) => { drag = true; moved = false; startX = e.clientX; startOff = x; }),
      on(window, "pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        x = startOff + dx;
      }),
      on(window, "pointerup", () => (drag = false)),
      on(root, "click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true),
      on(root, "dragstart", (e) => e.preventDefault()),
    ];
    if (followScroll) off.push(on(window, "scroll", () => { if (scrollY !== prevY) dir = scrollY > prevY ? 1 : -1; prevY = scrollY; }, { passive: true }));
    const frame = (now) => {
      const dt = Math.min(Math.max(0, (now - last) / 1000), 0.1); last = now;
      const w = track.offsetWidth;
      if (w) {
        if (!hover && !drag) x -= v * dt * dir;
        x = ((x % w) - w) % w; // keep in (-w, 0]
      }
      mover.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); off.forEach((f) => f()); };
  }, [speed, followScroll]);

  return (
    <div id={id} className={(className ? className + " " : "") + "mq"} ref={el}>
      <div className="mq-inner" ref={inner}>
        <div className="mq-track" ref={first}>{children(false)}</div>
        <div className="mq-track" aria-hidden="true">{children(true)}</div>
      </div>
    </div>
  );
}
