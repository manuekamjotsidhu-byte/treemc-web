"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function AnimationController() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
    );

    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          countObs.unobserve(el);
          if (el.dataset.counted === "1") return;
          el.dataset.counted = "1";

          const target = parseFloat(el.dataset.count || "0");
          const decimals = parseInt(el.dataset.decimals || "0", 10);
          const suffix = el.dataset.suffix || "";
          if (reduced || !Number.isFinite(target)) {
            el.textContent = target.toFixed(decimals) + suffix;
            return;
          }

          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals) + suffix;
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = target.toFixed(decimals) + suffix;
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.2 }
    );

    let scrollRaf = 0;
    const updateProgress = () => {
      scrollRaf = 0;
      const bar = barRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min((idx % 6) * 45, 225)}ms`;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 80) {
          el.classList.add("in");
        } else {
          obs.observe(el);
        }
      });

      document.querySelectorAll<HTMLElement>("[data-count]:not([data-counted])").forEach((el) => {
        countObs.observe(el);
      });
    };

    const onScroll = () => {
      scan();
      if (!reduced && !scrollRaf) {
        scrollRaf = requestAnimationFrame(updateProgress);
      }
    };

    let spotRaf = 0;
    let lastTarget: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;
    const canHover = !reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".spotlight, .card-clean");
      if (!target) return;
      lastTarget = target;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!spotRaf) {
        spotRaf = requestAnimationFrame(() => {
          spotRaf = 0;
          if (!lastTarget) return;
          const rect = lastTarget.getBoundingClientRect();
          lastTarget.style.setProperty("--mx", `${lastX - rect.left}px`);
          lastTarget.style.setProperty("--my", `${lastY - rect.top}px`);
        });
      }
    };

    scan();
    if (!reduced) updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (canHover) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const mo = new MutationObserver(() => {
      requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (canHover) window.removeEventListener("pointermove", onPointerMove);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (spotRaf) cancelAnimationFrame(spotRaf);
      mo.disconnect();
      obs.disconnect();
      countObs.disconnect();
    };
  }, [pathname]);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}
