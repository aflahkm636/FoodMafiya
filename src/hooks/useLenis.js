/* One Lenis instance for the whole app, driven by gsap.ticker (same options as js/main.js).
   Off with reduced motion, on low-end devices, and on privacy/terms (they never had it). */
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, env, setLenis } from "../lib/motion.js";

export function useLenis(enabled) {
  useEffect(() => {
    const e = env();
    if (!enabled || e.reduce || e.lowEnd) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      setLenis(null);
    };
  }, [enabled]);
}
