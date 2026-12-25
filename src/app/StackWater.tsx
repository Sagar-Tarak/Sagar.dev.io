"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { startSea } from "./sea";

gsap.registerPlugin(useGSAP);

/** Water behind the stack text. The star waits where the next logo will pop, and ends as the full stop. */
export function StackWater() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = root.current?.parentElement;
    const pin = root.current?.querySelector<HTMLElement>("[data-pin]");
    if (!section || !pin) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const stop = startSea({
        root: section,
        pin,
        night: true,
        guide: () => section.querySelector("[data-read] svg:not([data-open])") ?? section.querySelector(".dot"),
      });
      return () => stop?.();
    });
  });

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0">
      <div data-pin className="sticky top-0 h-svh">
        <canvas className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}
