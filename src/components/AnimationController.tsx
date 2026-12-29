"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnimationController() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Once a block is in, its entrance delay has to go too, or every later hover waits for it.
    const show = (el: HTMLElement) => {
      el.classList.add("in");
      window.setTimeout(() => {
        el.classList.add("done");
        el.style.transitionDelay = "";
      }, 560 + (parseFloat(el.style.transitionDelay) || 0));
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target as HTMLElement);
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

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min((idx % 6) * 45, 225)}ms`;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 80) {
          show(el);
        } else {
          obs.observe(el);
        }
      });

      document.querySelectorAll<HTMLElement>("[data-count]:not([data-counted])").forEach((el) => {
        countObs.observe(el);
      });
    };

    // At most one scan per frame.
    let queued = 0;
    const queue = () => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    };

    scan();
    window.addEventListener("scroll", queue, { passive: true });

    const mo = new MutationObserver(queue);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(queued);
      mo.disconnect();
      obs.disconnect();
      countObs.disconnect();
    };
  }, [pathname]);

  return null;
}
