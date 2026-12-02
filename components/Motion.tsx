"use client";
import { useEffect } from "react";

/** One RAF loop: Lenis is driven from gsap.ticker. Only transform and opacity are animated. */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let cleanup = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add("js");

      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);

      // Scroll speed drives marquee speed. Every value is clamped to a finite range, and a watchdog
      // restarts any loop that has stopped, so the bands can never stall (for example after a reload).
      const collect = () =>
        document.getAnimations().filter((a) => (a as CSSAnimation).animationName?.startsWith("marq-"));
      let marq = collect();
      let target = 1;
      let rate = 1;
      let frame = 0;
      lenis.on("scroll", ({ velocity }: { velocity: number }) => {
        const v = Number.isFinite(velocity) ? Math.abs(velocity) : 0;
        target = Math.min(8, Math.max(target, 1 + Math.min(v * 0.35, 7)));
      });
      const ease = () => {
        target += (1 - target) * 0.04;
        rate += (target - rate) * 0.1;
        rate = Number.isFinite(rate) ? Math.min(8, Math.max(1, rate)) : 1;
        if (++frame % 60 === 0) {
          if (marq.length === 0 || marq.some((a) => a.playState === "idle")) marq = collect();
          for (const a of marq) if (a.playState === "paused") a.play();
        }
        for (const a of marq) a.playbackRate = rate;
      };
      gsap.ticker.add(ease);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        gsap.fromTo(".line-mask > span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, delay: 0.1 });
        gsap.fromTo(".portrait", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "expo.out", delay: 0.25 });
        gsap.fromTo("[data-hero]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.6 });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.to(el, {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".rule").forEach((el) => {
          gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      cleanup = () => {
        ctx.revert();
        gsap.ticker.remove(tick);
        gsap.ticker.remove(ease);
        lenis.destroy();
        document.documentElement.classList.remove("js");
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return null;
}
