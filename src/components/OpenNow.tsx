"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

/**
 * Live open/closed state, computed in America/Detroit so it is correct for
 * a visitor in any timezone, with the holiday and special days in site.ts
 * taken into account (lib/hours.ts). Renders nothing until mounted to avoid a
 * hydration mismatch between server and client clocks.
 */
export default function OpenNow({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    // The rules, holiday days included, live in lib/hours.ts so the
    // build and this line can never disagree.
    const compute = () => setState(openStatus());

    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!state) {
    return <span className="inline-block h-5 w-40" aria-hidden />;
  }

  const dot = state.open ? "bg-emerald-500" : "bg-red";
  const text = tone === "light" ? "text-cream/80" : "text-ink/70";

  return (
    <span className={`inline-flex items-center gap-2 text-sm font-medium ${text}`}>
      <span className={`relative flex h-2 w-2`}>
        {state.open && (
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-60`} />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
      </span>
      {state.text}
    </span>
  );
}
