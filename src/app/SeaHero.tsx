"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { nav } from "./Nav";
import { createSheet, createWater, drawText } from "./water";

gsap.registerPlugin(useGSAP);

const NIGHT = `
uniform sampler2D uText;
uniform vec2 uLanding;
uniform vec3 uStar; // x, y, radius
uniform float uReveal, uSink;

void main() {
  vec2 p = position();
  vec2 slope = slopeAt(p);

  // The swell gets rough as the page scrolls away
  vec2 bend = slope * uBend + swellAt(p) * (1.0 + uSink * 14.0);
  float text = texture(uText, (p + bend) / uSize).a;
  text *= smoothstep(uReveal, uReveal - 220.0, distance(p, uLanding)) * (1.0 - smoothstep(0.35, 0.8, uSink));

  float light = lightOn(slope);
  vec3 water = mix(SEA, FOAM, max(light, 0.0) * 0.22);
  vec3 letters = mix(FOAM, SEA, -min(light, 0.0) * 0.9);
  color = vec4(mix(mix(water, letters, text), FOAM, disc(p, uStar)), 1.0);
}`;

/** Sagar means ocean, Tarak means star: the name floats on water and the full stop is the star. */
export function SeaHero({ resume }: { resume: string }) {
  const hero = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = hero.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pin = root.querySelector<HTMLElement>(".hero-pin")!;
        const canvas = root.querySelector("canvas")!;
        const name = root.querySelector<HTMLElement>(".hero-name")!;
        const dot = root.querySelector<HTMLElement>(".dot")!;
        const copy = root.querySelectorAll<HTMLElement>("[data-copy]");

        const showPlainName = () => {
          canvas.style.display = "none";
          name.style.cssText = "opacity: 1; animation: none";
        };
        const water = createWater(canvas, NIGHT);
        if (!water) showPlainName(); // the star still opens the next section below

        let width = 0;
        let height = 0;
        const home = { x: 0, y: 0, r: 0 };
        const star = { x: 0, y: 0, r: 0 };
        const intro = { fall: 0, reveal: 0, landed: false };
        let pointer: { x: number; y: number } | null = null;
        let lastTouch = 0;
        let nextRing = 0;

        const measure = () => {
          const box = pin.getBoundingClientRect();
          if (box.width === width && box.height === height) return;
          width = box.width;
          height = box.height;
          const full = dot.getBoundingClientRect();
          home.x = full.left - box.left + full.width / 2;
          home.y = full.top - box.top + full.height / 2;
          home.r = full.width / 2;
          if (!water) return;
          const dpr = Math.min(window.devicePixelRatio, 2);
          water.resize(width, height, dpr);
          const sheet = createSheet(box, dpr);
          name.querySelectorAll<HTMLElement>("[data-word]").forEach((word) => {
            if (sheet.ctx) drawText(sheet.ctx, word, box);
          });
          water.picture(sheet.canvas);
        };

        const tick = (time: number, delta: number) => {
          const scrolled = -root.getBoundingClientRect().top;
          if (scrolled > root.offsetHeight) return;
          const sink = gsap.utils.clamp(0, 1, scrolled / (root.offsetHeight - height));

          if (!intro.landed) {
            star.x = home.x;
            star.y = gsap.utils.interpolate(-home.r * 2, home.y, intro.fall);
          } else {
            // Touch has no hover, so the star goes home a moment after the tap.
            if (lastTouch && time - lastTouch > 2.2) {
              pointer = null;
              lastTouch = 0;
            }
            const target = pointer && sink < 0.05 ? pointer : home;
            const follow = 1 - Math.exp(-delta / 160);
            const dx = (target.x - star.x) * follow;
            const dy = (target.y - star.y) * follow;
            star.x += dx;
            star.y += dy;

            // Moving leaves a wake, resting sends out a slow ring.
            const moved = Math.hypot(dx, dy);
            if (moved > 0.4) water?.press(star.x, star.y, home.r * 0.9, Math.min(moved, 26) * 0.006);
            else if (time > nextRing) {
              water?.press(star.x, star.y, home.r, 0.16);
              nextRing = time + 2.8;
            }
          }

          // The star grows and clears up like a lens: the projects are already waiting underneath.
          const grow = gsap.utils.clamp(0, 1, (sink - 0.2) / 0.8) ** 2.4;
          const clear = gsap.utils.clamp(0, 1, (sink - 0.35) / 0.35);
          star.r = home.r + Math.hypot(width, height) * grow;
          const y = star.y + Math.sin(time * 1.6) * home.r * 0.12 * (1 - sink);
          pin.style.maskImage = clear
            ? `radial-gradient(circle at ${star.x}px ${y}px, rgb(0 0 0 / ${1 - clear}) ${star.r - 1}px, #000 ${star.r}px)`
            : "none";
          pin.style.visibility = sink === 1 ? "hidden" : "visible";
          pin.style.pointerEvents = sink > 0.5 ? "none" : "auto";
          if (sink === 1) return;

          water?.draw(time, delta, {
            uLanding: [home.x, home.y],
            uStar: [star.x, y, star.r],
            uReveal: intro.reveal,
            uSink: sink,
          });
          gsap.set(copy, { autoAlpha: 1 - gsap.utils.clamp(0, 1, sink / 0.35) });
        };

        const timeline = gsap.timeline({ paused: true });
        timeline
          .to(intro, { fall: 1, duration: 0.75, ease: "power2.in" }, 0.25)
          .add(() => {
            intro.landed = true;
            nextRing = gsap.ticker.time + 3;
            water?.press(home.x, home.y, home.r * 2.2, 0.9);
          })
          .to(intro, { reveal: Math.hypot(window.innerWidth, window.innerHeight) + 220, duration: 1.7, ease: "power1.out" });

        const place = (event: PointerEvent) => {
          const box = pin.getBoundingClientRect();
          return { x: event.clientX - box.left, y: event.clientY - box.top };
        };
        const onLink = (event: PointerEvent) => (event.target as Element).closest("a") !== null;
        const onMove = (event: PointerEvent) => {
          if (event.pointerType === "mouse") pointer = onLink(event) ? null : place(event);
        };
        const onDown = (event: PointerEvent) => {
          if (onLink(event)) return;
          const { x, y } = place(event);
          water?.press(x, y, home.r * 2, 0.7);
          if (event.pointerType === "mouse") return;
          pointer = { x, y };
          lastTouch = gsap.ticker.time;
        };
        const onLeave = (event: PointerEvent) => {
          if (event.pointerType === "mouse") pointer = null;
        };
        let alive = true;
        const observer = new ResizeObserver(measure);
        // The name has to be drawn in the real font, not the fallback.
        document.fonts.ready.then(() => {
          if (!alive) return;
          name.style.animation = "none";
          measure();
          observer.observe(pin);
          gsap.ticker.add(tick);
          timeline.play();
        });

        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerdown", onDown);
        root.addEventListener("pointerleave", onLeave);
        canvas.addEventListener("webglcontextlost", showPlainName);
        return () => {
          alive = false;
          observer.disconnect();
          timeline.kill();
          gsap.ticker.remove(tick);
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerdown", onDown);
          root.removeEventListener("pointerleave", onLeave);
          canvas.removeEventListener("webglcontextlost", showPlainName);
          pin.removeAttribute("style");
          gsap.set(copy, { clearProps: "all" });
        };
      });
    },
    { scope: hero }
  );

  return (
    <section ref={hero} id="top" className="sea tone-dark pointer-events-none relative z-10 text-ink">
      <div className="hero-pin pointer-events-auto bg-paper">
        <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div className="hero-face shell">
          <nav
            data-copy
            aria-label="Main"
            className="flex items-center justify-between py-4 text-[15px] font-medium"
          >
            <a href="#top" className="hidden py-2 sm:block">
              Sagar Tarak
            </a>
            <ul className="flex w-full justify-between sm:w-auto sm:gap-8">
              {nav.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="block py-2 underline-offset-8 hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <h1 className="hero-name">
            <span className="hero-word">
              <span data-word>SAGAR</span>
            </span>{" "}
            <span className="hero-word">
              <span data-word>TARAK</span>
              <i className="dot" aria-hidden="true" />
            </span>
          </h1>

          <div data-copy className="flex flex-col justify-between gap-6 pb-7 sm:flex-row sm:items-end lg:pb-10">
            <div>
              <p className="max-w-[30ch] text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                Full Stack Developer in Raipur, India. I build enterprise ERP and finance systems.
              </p>
              <p className="mt-3 text-lg text-muted-ink">Sagar means ocean. Tarak means star.</p>
            </div>
            <div className="flex shrink-0 items-center gap-6 whitespace-nowrap font-medium">
              <a
                href="#work"
                className="rounded-full bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-muted-ink active:translate-y-px"
              >
                See the work
              </a>
              <a href={resume} target="_blank" className="link">
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
