"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

type Tab = { id: string; label: React.ReactNode; icon?: string; flag?: string; iconNode?: React.ReactNode };
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Row of choices whose highlight slides to the picked one. */
export default function SlidingTabs({ tabs, active, onChange, label, className = "", tabClass = "", activeText, idleClass = "", markerClass }: {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
  tabClass?: string;
  activeText: string;
  idleClass?: string;
  markerClass: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [mark, setMark] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [glide, setGlide] = useState(false);
  const ids = tabs.map((t) => t.id).join("|");

  useIsoLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const place = () => {
      const b = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (b) setMark({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active, ids]);

  return (
    <div ref={box} role="group" aria-label={label} className={`relative ${className}`}>
      {mark && (
        <span
          aria-hidden="true"
          className={`absolute left-0 top-0 ${markerClass}`}
          style={{ width: mark.w, height: mark.h, transform: `translate3d(${mark.x}px, ${mark.y}px, 0)`, transition: glide ? "transform .38s cubic-bezier(.22,1,.36,1), width .38s cubic-bezier(.22,1,.36,1), height .38s cubic-bezier(.22,1,.36,1)" : "none" }}
        />
      )}
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={on}
            onClick={() => { setGlide(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); onChange(t.id); }}
            className={`relative inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${tabClass} ${on ? `${activeText} ${mark ? "" : markerClass}` : idleClass}`}
          >
            {t.icon && <img width="16" height="16" decoding="async" src={t.icon} alt="" className="h-4 w-4 rounded-sm object-contain" />}
            {t.flag && <img width="24" height="16" decoding="async" src={t.flag} alt="" className="h-4 w-6 rounded object-cover" />}
            {t.iconNode}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
