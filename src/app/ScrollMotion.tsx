"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Words light up with the scroll. The text starts closed up, and each logo pops open
 * between two words and pushes the rest of its line along.
 * Only transforms move, so lines never rewrap and the page height stays put.
 */
function readAndPop(text: Element) {
  const pieces = [...text.querySelectorAll(".word, svg")];
  const pops = new Map(
    pieces.filter((el): boolean => el.matches("svg")).map((el) => [el, { open: 0, gap: 0, width: 0 }])
  );
  let lefts: number[] = [];

  const render = () => {
    let shift = 0;
    pieces.forEach((el, index) => {
      if (lefts[index] < lefts[index - 1]) shift = 0; // new line
      const pop = pops.get(el);
      if (!pop) return gsap.set(el, { x: shift });
      const closed = 1 - pop.open;
      gsap.set(el, { x: shift - (closed * pop.width) / 2, scale: pop.open, rotation: closed * -120 });
      shift -= closed * pop.gap;
    });
  };

  const measure = () => {
    gsap.set(pieces, { x: 0, scale: 1, rotation: 0 });
    lefts = pieces.map((el) => el.getBoundingClientRect().left);
    pops.forEach((pop, el) => {
      pop.width = el.getBoundingClientRect().width;
      pop.gap = lefts[pieces.indexOf(el) + 1] - lefts[pieces.indexOf(el)];
    });
    render();
  };
  measure();

  const tl = gsap.timeline({
    scrollTrigger: { trigger: text, start: "top 80%", end: "bottom 60%", scrub: true, onRefresh: measure },
    // The pop runs on its own clock, a bounce tied to the scroll feels flat.
    onUpdate: () =>
      tweens.forEach(({ el, at, tween }) => {
        const open = tl.time() > at;
        if (open === el.hasAttribute("data-open")) return;
        el.toggleAttribute("data-open", open);
        if (open) {
          tween.play();
          el.dispatchEvent(new Event("pop", { bubbles: true })); // the water behind answers with a ripple
        } else tween.reverse();
      }),
  });
  pops.forEach((_pop, el) => el.removeAttribute("data-open"));
  const tweens = [...pops].map(([el, pop]) => ({
    el,
    at: pieces.indexOf(el),
    tween: gsap.to(pop, { open: 1, duration: 0.7, ease: "back.out(2.6)", paused: true, onUpdate: render }),
  }));
  pieces.forEach((el, index) => {
    if (!pops.has(el)) tl.fromTo(el, { opacity: 0.18 }, { opacity: 1, duration: 3, ease: "none" }, index);
  });
  return tl;
}

/** Page stays server-rendered; elements opt in with data-lines, data-read and data-dot. */
export function ScrollMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Lenis turns itself off for reduced motion and leaves touch scrolling native.
      const lenis = new Lenis({ anchors: true, lerp: 0.09 });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((heading) => {
          SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            linesClass: "line",
            autoSplit: true,
            onSplit: (split) => {
              // A resize can change the line count after GSAP measured, so measure again.
              ScrollTrigger.refresh(true);
              return gsap.from(split.lines, {
                yPercent: 110,
                duration: 1.1,
                stagger: 0.09,
                ease: "expo.out",
                scrollTrigger: { trigger: heading, start: "top 88%", once: true },
              });
            },
          });
        });

        SplitText.create("[data-read]", {
          type: "words",
          wordsClass: "word",
          aria: "none",
          autoSplit: true,
          onSplit: (split) => readAndPop(split.elements[0]),
        });

        // The full stop from the hero grows into the whole contact section.
        gsap.fromTo(
          "[data-dot]",
          // 58% down is the empty gap between the heading and the email, so the dot starts clean.
          { clipPath: "circle(3% at 50% 58%)" },
          {
            clipPath: "circle(125% at 50% 58%)",
            ease: "power2.in",
            scrollTrigger: { trigger: "[data-dot]", start: "top 45%", end: "top 5%", scrub: true },
          }
        );

        // Reduced motion can be switched on later, so the logos must not stay hidden.
        return () => gsap.set("[data-read] svg", { clearProps: "transform" });
      });

      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}
