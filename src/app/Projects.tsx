"use client";

import { useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";

gsap.registerPlugin(useGSAP);

const REST = 0.14; // part of each step where a name lies still, before and after it sails
const LEVEL = 0.6; // where the sea starts, from the top of the screen. Same in globals.css
const COLS = 96; // the surface is a row of springs

/** Project names sail past on the sea, one per screen of scroll. The star is the sun and opens the site. */
export function Projects() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pin = section.querySelector<HTMLElement>("[data-pin]")!;
        const sea = section.querySelector<HTMLElement>("[data-sea]")!;
        const sun = section.querySelector<HTMLElement>("[data-sun]")!;
        const stops = gsap.utils.toArray<HTMLElement>("[data-stop]", section);
        // Every name is there twice, blue in the air and white under water
        const names = gsap.utils.toArray<HTMLElement>("h3", section).map((element, index) => ({
          element,
          index: index % projects.length,
          left: 0,
          right: 0,
          letters: gsap.utils.toArray<HTMLElement>("[data-letter]", element).map((letter) => ({
            element: letter,
            x: 0,
            y: 0,
            tilt: 0,
          })),
        }));

        let width = 1;
        let height = 1;
        let shown = 0;
        let lastAt = 0;
        let debt = 0;
        let grow = 1;
        let mouse = { x: 0, y: 0 };
        const disc = { x: 0, y: 0, r: 0 }; // the sun at its highest
        const water = new Float32Array(COLS); // px the waves add to the level, down is positive
        const speed = new Float32Array(COLS);
        const ease = gsap.parseEase("sine.inOut");
        section.classList.add("sail");

        /** Every name gets the size that fills the screen from edge to edge. */
        const measure = () => {
          width = pin.clientWidth;
          height = pin.clientHeight;
          disc.r = sun.offsetWidth / 2;
          disc.x = sun.offsetLeft + disc.r;
          disc.y = sun.offsetTop + disc.r;
          const room = width - 2 * parseFloat(getComputedStyle(names[0].element.parentElement!).paddingLeft);
          for (const name of names) {
            const { style } = name.element;
            style.fontSize = "100px";
            style.fontSize = `${Math.min((room / name.element.offsetWidth) * 100, height * 0.4)}px`;
            name.left = name.element.offsetLeft;
            name.right = name.left + name.element.offsetWidth;
            for (const letter of name.letters) {
              letter.x = name.left + letter.element.offsetLeft + letter.element.offsetWidth / 2;
            }
          }
        };

        const step = () => {
          for (let i = 0; i < COLS; i++) {
            const around = (water[Math.max(i - 1, 0)] + water[Math.min(i + 1, COLS - 1)]) / 2;
            speed[i] = (speed[i] + (around - water[i]) * 0.5 - water[i] * 0.003) * 0.985;
          }
          for (let i = 0; i < COLS; i++) water[i] += speed[i];
        };

        const push = (x: number, force: number) => {
          const col = (x / width) * (COLS - 1);
          for (let i = Math.max(0, Math.ceil(col - 5)); i <= Math.min(COLS - 1, col + 5); i++) {
            speed[i] += force * Math.exp(-((i - col) ** 2) / 6);
          }
        };

        const tick = (time: number, delta: number) => {
          const { top, bottom } = section.getBoundingClientRect();
          if (top > 0 || bottom < 0) return; // until it pins, the hero covers it

          const travel = gsap.utils.clamp(0, projects.length - 1, -stops[0].getBoundingClientRect().top / height);
          const from = Math.min(Math.floor(travel), projects.length - 2);
          const sail = ease(gsap.utils.clamp(0, 1, (travel - from - REST) / (1 - 2 * REST)));
          const at = from + sail;
          const moved = gsap.utils.clamp(-50, 50, (at - lastAt) * width);
          lastAt = at;
          if (Math.round(at) !== shown) setActive((shown = Math.round(at)));

          // Same wave speed on 60Hz and 144Hz screens
          debt = Math.min(debt + delta, 50);
          for (; debt >= 8.3; debt -= 8.3) step();

          const swell = Math.min(width, height) * 0.009;
          const surface = (x: number) => {
            const col = gsap.utils.clamp(0, COLS - 1.001, (x / width) * (COLS - 1));
            const i = Math.floor(col);
            return (
              height * LEVEL +
              swell * Math.sin((x / width) * 5 + time * 1.3) +
              swell * 0.5 * Math.sin((x / width) * 11 - time * 1.9) +
              gsap.utils.interpolate(water[i], water[i + 1], col - i)
            );
          };

          const follow = 1 - Math.exp(-delta / 90);
          names.forEach(({ element, index, left, right, letters }, copy) => {
            const x = (index - at) * width * 1.12;
            element.style.transform = `translateX(${x}px)`;
            if (Math.abs(index - at) >= 1) return;
            // It pushes the water up in front and leaves a dip behind
            if (copy < projects.length) {
              push(left + x, moved * -0.05);
              push(right + x, moved * 0.05);
            }
            for (const letter of letters) {
              const here = letter.x + x;
              letter.y += (surface(here) - height * LEVEL - letter.y) * follow;
              // Less than the real slope, names have to stay easy to read
              letter.tilt += (((surface(here + 20) - surface(here - 20)) / 40) * 0.65 - letter.tilt) * follow;
              letter.element.style.transform = `translateY(${letter.y}px) rotate(${letter.tilt}rad)`;
            }
          });

          // The sun sets on the left with the old name and rises on the right with the next one
          const set = Math.sin(sail * Math.PI);
          const dx = (sail < 0.5 ? -sail : 1 - sail) * width * 0.3;
          const dy = set * (height * LEVEL - disc.y + disc.r * 1.6);
          sun.style.transform = `translate(${dx}px, ${dy}px)`;
          sun.style.opacity = String(Math.max(1 - set * 4, 0));
          sun.style.visibility = set > 0.25 ? "hidden" : "visible";
          grow += ((sun.matches(":hover") ? 1.1 : 1) - grow) * follow;

          // Sea and sun are cut from one blue layer with white names, so letters flip color in front of both
          const line = Array.from({ length: COLS }, (_, col) => {
            const x = (col / (COLS - 1)) * width;
            return `${x.toFixed(1)} ${surface(x).toFixed(1)}`;
          });
          const r = disc.r * grow;
          const floor = height + 9; // past the edge, or it shows as a thin line
          const circle = `M${disc.x + dx - r} ${disc.y + dy}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0Z`;
          sea.style.clipPath = `path("M${line.join("L")}L${width} ${floor}L0 ${floor}Z${circle}")`;
        };

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = pin.getBoundingClientRect();
          const now = { x: event.clientX - rect.left, y: event.clientY - rect.top };
          const near = Math.max(0, 1 - Math.abs(now.y - height * LEVEL) / (height * 0.3));
          const force = now.y - mouse.y + Math.abs(now.x - mouse.x) * 0.4;
          push(now.x, gsap.utils.clamp(-24, 24, force) * near * 0.1);
          mouse = now;
        };
        const onFocus = (event: FocusEvent) => {
          const link = event.target as Element;
          const index = names.findIndex(({ element }) => element.contains(link));
          // Tabbing to a name that is still out of sight
          if (index >= 0 && link.matches(":focus-visible")) stops[index].scrollIntoView();
        };

        const observer = new ResizeObserver(measure);
        observer.observe(pin);
        document.fonts.ready.then(measure);
        pin.addEventListener("pointermove", onMove);
        pin.addEventListener("focusin", onFocus);
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          observer.disconnect();
          pin.removeEventListener("pointermove", onMove);
          pin.removeEventListener("focusin", onFocus);
          section.classList.remove("sail");
          sea.removeAttribute("style");
          sun.removeAttribute("style");
          for (const { element, letters } of names) {
            element.removeAttribute("style");
            letters.forEach((letter) => letter.element.removeAttribute("style"));
          }
        };
      });
    },
    { scope: root }
  );

  const list = (
    <ul>
      {projects.map((project, index) => (
        <li key={project.url} data-active={index === active} className="shell">
          <h3>
            <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={project.name}>
              {[...project.name].map((letter, position) => (
                <span key={position} data-letter aria-hidden="true" className="inline-block whitespace-pre">
                  {letter}
                </span>
              ))}
            </a>
          </h3>
          <div data-info className="text-xl leading-snug sm:text-2xl">
            <p className="max-w-[32ch]">{project.description}</p>
            <p className="mt-2 text-lg text-muted-ink">{project.tags.join(", ")}</p>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={root} className="projects relative" style={{ "--steps": projects.length - 1 } as CSSProperties}>
      {projects.map((project, index) => (
        <span
          key={project.url}
          data-stop
          id={index ? `work-${index + 1}` : "work"}
          className="absolute"
          style={{ top: `calc(${index * 100}svh + var(--hand))` }}
        />
      ))}

      <div data-pin className="relative overflow-clip">
        <div className="shell pt-6 lg:pt-8">
          <h2 data-lines className="title">
            Selected work
          </h2>
        </div>
        {list}
        <div data-sea inert className="tone-dark bg-paper text-ink">
          {list}
        </div>
        {/* Same link as the name, so screen readers and the Tab key skip it */}
        <a
          data-sun
          href={projects[active].url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="tone-dark text-xl font-medium text-ink"
        >
          Visit site
        </a>
        <nav data-index aria-label="Projects" className="tone-dark text-lg leading-snug">
          {projects.map((project, index) => (
            <a
              key={project.url}
              href={index ? `#work-${index + 1}` : "#work"}
              aria-current={index === active || undefined}
              className={`block py-0.5 transition-colors duration-300 hover:text-ink ${
                index === active ? "text-ink" : "text-muted-ink"
              }`}
            >
              {project.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
