"use client";

import React, { useEffect, useState } from "react";

/** Keeps a panel on the page for a moment after it closes, so it can fade out. */
export default function Presence({ open, className = "", children }: { open: boolean; className?: string; children: React.ReactNode }) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open || !mounted) return;
    const t = window.setTimeout(() => setMounted(false), 170);
    return () => window.clearTimeout(t);
  }, [open, mounted]);

  if (!mounted) return null;
  return (
    <div className={`${open ? "panel-in" : "panel-out"} ${className}`} inert={!open}>
      {children}
    </div>
  );
}
