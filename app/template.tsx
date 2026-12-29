"use client";

import React, { useEffect, useState } from "react";

let visited = false;

/** Fades a page in when you move to it from another page. The first page shows at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(visited);
  useEffect(() => { visited = true; }, []);
  return <div className={fade ? "page-in" : undefined}>{children}</div>;
}
