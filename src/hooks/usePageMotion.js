/* Port of startMotion() from js/main.js, run once per page inside useGSAP.
   Every selector, duration, ease, start/end and parallax value is copied from the original.
   useGSAP reverts all tweens and ScrollTriggers when the page unmounts, so navigating
   back and forth never stacks triggers, and StrictMode's double run is cleaned up too. */
import { useLocation } from "react-router-dom";
import { gsap, useGSAP, env, motionAllowed } from "../lib/motion.js";

/* Wrap each word in .mask > span (or .w), and remember the original markup to restore on cleanup.
   Only used on elements whose text React renders through dangerouslySetInnerHTML (see lib/text.js),
   so React never loses track of a text node. */
function splitWords(el, wrap, undo) {
  const original = el.innerHTML;
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => wrap(esc(w))).join(" ");
  undo.push(() => { el.innerHTML = original; });
}
const mask = (w) => `<span class="mask"><span>${w}</span></span>`;

/* Magnetic pull on .magnetic buttons (fine pointers only) */
export function magnetic(buttons, undo) {
  if (!env().fine) return;
  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e) => { const r = btn.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.25); yTo((e.clientY - r.top - r.height / 2) * 0.35); };
    const leave = () => { xTo(0); yTo(0); };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerleave", leave);
    undo.push(() => { btn.removeEventListener("pointermove", move); btn.removeEventListener("pointerleave", leave); });
  });
}

export function usePageMotion(scope, dependencies = []) {
  const { pathname } = useLocation();
  useGSAP(() => {
    if (!motionAllowed(pathname) || !scope.current) return;
    const root = scope.current;
    const $ = (s) => root.querySelector(s);
    const $$ = (s) => [...root.querySelectorAll(s)];
    const { lowEnd } = env();
    const undo = [];

    if ($(".hero-title")) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-title .line > span", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from(".hero .eyebrow, .hero-sub, .hero-actions", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.8")
        .from(".hero-photo", { clipPath: "inset(12% 12% 12% 12% round 40px)", duration: 1.3, ease: "expo.out" }, 0.1)
        .from(".hero-photo img", { scale: 1.35, duration: 1.6, ease: "expo.out" }, 0.1)
        .from(".hero-sticker", { scale: 0, rotate: -40, duration: 0.9, ease: "back.out(1.6)" }, 0.7)
        .from(".hero-ticker", { yPercent: 100, opacity: 0, duration: 0.8 }, 0.6);
      /* Scroll spin. Fixed (bug 8): it used to tween the same `rotate` as the entrance above, so it
         started from -40° instead of the resting -10° and the sticker jumped on the first scroll.
         It now drives the separate CSS `rotate` property (0 → 360°), which adds to the transform:
         resting angle -10°, end angle 350°, same as intended, and no conflict with the entrance. */
      const sticker = $(".hero-sticker");
      if (!lowEnd && sticker) {
        const spin = { deg: 0 };
        gsap.to(spin, { deg: 360, ease: "none", onUpdate: () => { sticker.style.rotate = spin.deg + "deg"; },
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        undo.push(() => { sticker.style.rotate = ""; });
      }
    }
    // Page titles on inner pages
    $$(".page-hero h1").forEach((h) => {
      splitWords(h, mask, undo);
      gsap.from(h.querySelectorAll(".mask > span"), { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.07 });
      gsap.from(".page-hero .eyebrow, .page-hero .ph-sub, .page-hero .ph-actions", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.2 });
    });

    $$("[data-lines]").forEach((h) => {
      splitWords(h, mask, undo);
      gsap.from(h.querySelectorAll(".mask > span"), { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: h, start: "top 88%", once: true } });
    });

    const intro = $("[data-words]");
    if (intro) {
      splitWords(intro, (w) => `<span class="w">${w}</span>`, undo);
      gsap.fromTo(intro.querySelectorAll(".w"), { opacity: 0.15 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: intro, start: "top 80%", end: "bottom 45%", scrub: true } });
    }

    $$(".reveal-img").forEach((fig) => {
      if (fig.classList.contains("hero-photo")) return;
      const img = fig.querySelector("img");
      if (!img) return;
      const para = img.hasAttribute("data-parallax") && !lowEnd;
      gsap.from(fig, { opacity: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: fig, start: "top 90%", once: true } });
      gsap.fromTo(img, { scale: para ? 1.26 : 1.1 }, { scale: para ? 1.14 : 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: fig, start: "top 90%", once: true } });
    });
    if (!lowEnd) $$("[data-parallax]").forEach((img) => {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.closest("figure, section"), start: "top bottom", end: "bottom top", scrub: true } });
    });

    // Groups of cards rise in
    const rise = (sel) => {
      const items = $$(sel);
      if (!items.length) return;
      gsap.from(items, { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.06, clearProps: "transform,opacity",
        scrollTrigger: { trigger: items[0].parentElement, start: "top 88%", once: true } });
    };
    ["#brandGrid > li", "#dishGrid > li", ".points li", ".rise > *"].forEach(rise);
    $$(".tamil").forEach((t) => gsap.from(t, { yPercent: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 92%", once: true } }));

    magnetic($$(".magnetic"), undo);
    return () => undo.reverse().forEach((f) => f());
  }, { scope, dependencies: [pathname, ...dependencies], revertOnUpdate: true });
}
