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

      // Section titles: words rise out of a mask when scrolled into view.
      const wordCtx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".sec-head .h2").forEach((h) => {
          const text = h.textContent ?? "";
          h.setAttribute("aria-label", text);
          h.textContent = "";
          const spans: HTMLElement[] = [];
          text.split(" ").forEach((w, i, arr) => {
            const m = document.createElement("span");
            m.className = "word-mask";
            m.setAttribute("aria-hidden", "true");
            const inner = document.createElement("span");
            inner.textContent = w;
            m.appendChild(inner);
            h.appendChild(m);
            if (i < arr.length - 1) h.appendChild(document.createTextNode(" "));
            spans.push(inner);
          });
          gsap.fromTo(spans, { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: h, start: "top 90%", once: true } });
        });
        // List points and stack cells stagger in.
        gsap.utils.toArray<HTMLElement>(".row ul").forEach((ul) => {
          gsap.from(ul.children, { opacity: 0, x: -16, duration: 0.7, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: ul, start: "top 90%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>(".facts").forEach((dl) => {
          gsap.from(dl.children, { opacity: 0, y: 14, duration: 0.7, ease: "power3.out", stagger: 0.07, scrollTrigger: { trigger: dl, start: "top 90%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>(".shot-row").forEach((row) => {
          gsap.from(row.querySelectorAll(".shot"), { opacity: 0, y: 40, duration: 1, ease: "expo.out", stagger: 0.15, scrollTrigger: { trigger: row, start: "top 90%", once: true } });
        });
        gsap.from(".footer .wrap > span", { opacity: 0, y: 12, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: ".footer", start: "top 98%", once: true } });
      });

      // Pointer effects, fine pointers only: magnetic buttons, portrait tilt, follower dot.
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const offs: Array<() => void> = [];
      if (fine) {
        document.querySelectorAll<HTMLElement>(".btn").forEach((b) => {
          const mx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3.out" });
          const my = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            mx((e.clientX - (r.left + r.width / 2)) * 0.25);
            my((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => { mx(0); my(0); };
          b.addEventListener("pointermove", move);
          b.addEventListener("pointerleave", leave);
          offs.push(() => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", leave); });
        });
        const pt = document.querySelector<HTMLElement>(".portrait");
        if (pt) {
          const rx = gsap.quickTo(pt, "rotationY", { duration: 0.6, ease: "power3.out" });
          const ry = gsap.quickTo(pt, "rotationX", { duration: 0.6, ease: "power3.out" });
          gsap.set(pt, { transformPerspective: 900 });
          const move = (e: PointerEvent) => {
            const r = pt.getBoundingClientRect();
            rx(((e.clientX - r.left) / r.width - 0.5) * 8);
            ry(-((e.clientY - r.top) / r.height - 0.5) * 8);
          };
          const leave = () => { rx(0); ry(0); };
          pt.addEventListener("pointermove", move);
          pt.addEventListener("pointerleave", leave);
          offs.push(() => { pt.removeEventListener("pointermove", move); pt.removeEventListener("pointerleave", leave); });
        }
        const dot = document.createElement("div");
        dot.className = "cursor-dot";
        dot.setAttribute("aria-hidden", "true");
        document.body.appendChild(dot);
        const dx = gsap.quickTo(dot, "x", { duration: 0.25, ease: "power3.out" });
        const dy = gsap.quickTo(dot, "y", { duration: 0.25, ease: "power3.out" });
        const mv = (e: PointerEvent) => {
          dot.classList.add("on");
          dx(e.clientX); dy(e.clientY);
          dot.classList.toggle("big", !!(e.target as HTMLElement).closest("a, button, .btn, input, textarea"));
        };
        const out = () => dot.classList.remove("on");
        window.addEventListener("pointermove", mv);
        document.documentElement.addEventListener("pointerleave", out);
        offs.push(() => { window.removeEventListener("pointermove", mv); document.documentElement.removeEventListener("pointerleave", out); dot.remove(); });
      }

      cleanup = () => {
        offs.forEach((f) => f());
        wordCtx.revert();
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
