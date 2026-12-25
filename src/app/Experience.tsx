"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { education, jobs } from "@/data/experience";

gsap.registerPlugin(useGSAP);

const places = [
  ...jobs.map((job) => ({ short: job.short, name: job.company, role: job.role, period: job.period, text: job.summary })),
  { short: education.short, name: education.degree, role: education.school, period: education.period, text: "" },
];
const POINTS = 48; // corners along the waterline

/** One giant name per screen. Scrolling raises the water, which floods it with the next one. */
export function Experience() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pin = section.querySelector<HTMLElement>("[data-pin]")!;
        const stars = gsap.utils.toArray<HTMLElement>("[data-star]", section);
        const panels = gsap.utils.toArray<HTMLElement>("li", section);
        const dots = gsap.utils.toArray<HTMLElement>(".dot", section);
        const ease = gsap.parseEase("sine.inOut");
        section.classList.add("tide");

        let lastTop = section.getBoundingClientRect().top;
        let swell = 0;

        const tick = (time: number, delta: number) => {
          const { top } = section.getBoundingClientRect();
          const box = pin.getBoundingClientRect();
          const { width, height } = box;
          // Faster scroll, rougher water
          const speed = Math.min(Math.abs(top - lastTop) / Math.max(delta, 1), 3);
          swell += (speed - swell) * (1 - Math.exp(-delta / 300));
          lastTop = top;
          if (box.top > window.innerHeight || box.bottom < 0) return;

          const progress = gsap.utils.clamp(0, 1, -top / (section.offsetHeight - height));
          const travel = progress * (panels.length - 0.75);
          const current = Math.min(Math.floor(travel), panels.length - 2);
          // Each place rests before the next wave comes
          const rise = gsap.utils.clamp(0, 1, (travel - current - 0.25) / 0.75);
          const wave = height * (0.018 + swell * 0.02);
          const level = gsap.utils.interpolate(height + wave * 2, -wave * 2, ease(rise));
          const surface = (x: number) =>
            level +
            wave * Math.sin((x / width) * 5 + time * 1.3) +
            wave * 0.5 * Math.sin((x / width) * 11 - time * 1.9);

          panels.forEach((panel, index) => {
            const flooding = index === current + 1;
            panel.style.visibility = index > current + 1 || (flooding && rise === 0) ? "hidden" : "visible";
            if (!flooding || rise === 1) {
              panel.style.clipPath = "none";
              return;
            }
            const line = Array.from({ length: POINTS + 1 }, (_, point) => {
              const x = (point / POINTS) * width;
              return `${x.toFixed(1)}px ${surface(x).toFixed(1)}px`;
            });
            panel.style.clipPath = `polygon(${line.join()},100% 101%,0 101%)`; // past the edge, or it shows as a thin line
          });

          // The star is the full stop. The water lifts it, then it sinks to the end of the next name.
          const [from, to] = [dots[current], dots[current + 1]].map((dot) => {
            const rect = dot.getBoundingClientRect();
            return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2, r: rect.width / 2 };
          });
          const sink = ease(gsap.utils.clamp(0, 1, (rise - 0.62) / 0.36));
          const x = gsap.utils.interpolate(from.x, to.x, sink);
          const floating = Math.min(from.y, surface(x) - from.r * 0.4);
          const y = gsap.utils.interpolate(floating, to.y, sink);
          const r = gsap.utils.interpolate(from.r, to.r, sink);
          // Every place has its own copy in its own color, so the waterline splits the star in two
          for (const star of stars) {
            star.style.transform = `translate(${x - r}px, ${y - r}px)`;
            star.style.width = star.style.height = `${r * 2}px`;
          }
        };

        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          section.classList.remove("tide");
          panels.forEach((panel) => panel.removeAttribute("style"));
        };
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="places">
      <div data-pin className="relative overflow-clip">
        <ul>
          {places.map((place, index) => (
            <li
              key={place.name}
              className={`${index % 2 ? "tone-light" : "tone-dark"} shell flex min-h-svh flex-col justify-between gap-6 bg-paper pb-7 pt-20 text-lg leading-snug text-ink [container-type:inline-size] sm:text-2xl lg:pb-10 xl:pt-10`}
            >
              <div className="justify-between gap-6 sm:flex">
                <h3 className="tracking-[-0.012em] sm:max-w-[24ch]">{place.name}</h3>
                <p className="shrink-0 text-muted-ink">{place.period}</p>
              </div>
              {/* The same name again, so screen readers skip it */}
              <p
                aria-hidden="true"
                className="-ml-[0.05em] whitespace-nowrap text-[min(37cqw,60svh)] font-medium leading-[0.74] tracking-[-0.055em]"
              >
                {place.short}
                <i className="dot" />
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                <p>{place.role}</p>
                {place.text && <p className="max-w-[32ch] text-muted-ink sm:text-ink">{place.text}</p>}
              </div>
              <span data-star aria-hidden="true" className="absolute left-0 top-0 hidden rounded-full" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
