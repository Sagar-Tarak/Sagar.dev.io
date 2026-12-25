import gsap from "gsap";
import { createSheet, createWater, drawText } from "./water";

const FLOAT = `
uniform sampler2D uText;
uniform vec3 uStar;
uniform vec2 uLand;
uniform float uReveal, uNight;

void main() {
  vec2 p = position();
  vec2 slope = slopeAt(p);
  float text = texture(uText, (p + slope * uBend + swellAt(p)) / uSize).a
             * smoothstep(uReveal, uReveal - 220.0, distance(p, uLand));

  float light = lightOn(slope);
  vec3 paper = mix(FOAM, SEA, uNight);
  vec3 ink = mix(SEA, FOAM, uNight);
  vec3 water = mix(paper, ink, max(light, 0.0) * 0.2);
  vec3 c = mix(water, mix(ink, paper, -min(light, 0.0) * 0.9), text);
  color = vec4(mix(c, ink, disc(p, uStar)), 1.0);
}`;

interface Spot {
  x: number;
  y: number;
  r: number;
}

interface Options {
  root: HTMLElement;
  /** The box the canvas fills. */
  pin: HTMLElement;
  night: boolean;
  /** Text to float, with a .dot after it where the star lands. */
  text?: HTMLElement;
  /** When the star should come down to the text. */
  ready?: () => boolean;
  /** Takes over the star completely, used when it reads along with the text. */
  guide?: () => Element | null;
}

/** Water with floating text and the star. Returns the clean-up, or null without WebGL2. */
export function startSea({ root, pin, night, text, ready, guide }: Options) {
  const canvas = pin.querySelector("canvas");
  const water = canvas && createWater(canvas, FLOAT);
  if (!canvas || !water) return null;

  let width = 0;
  let height = 0;
  let end: Spot | null = null; // the full stop after the text
  let landed = false;
  let pointer: { x: number; y: number } | null = null;
  let nextRing = 0;
  let started = false;
  const star = { x: 0, y: 0, r: 0 };
  const reveal = { size: 0 };

  const spotOf = (element: Element): Spot => {
    const box = pin.getBoundingClientRect();
    const rect = element.getBoundingClientRect();
    return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2, r: rect.width / 2 };
  };

  const measure = () => {
    const box = pin.getBoundingClientRect();
    if (box.width === width && box.height === height) return;
    width = box.width;
    height = box.height;
    const dpr = Math.min(window.devicePixelRatio, 2);
    water.resize(width, height, dpr);
    const dot = text?.parentElement?.querySelector(".dot");
    end = dot ? spotOf(dot) : null;

    const sheet = createSheet(box, dpr);
    if (sheet.ctx && text) drawText(sheet.ctx, text, box);
    water.picture(sheet.canvas);
  };

  const tick = (time: number, delta: number) => {
    const box = pin.getBoundingClientRect();
    if (box.top > window.innerHeight || box.bottom < 0) return;

    const guided = guide?.();
    const wanted = ready?.() ?? false;
    const flying = wanted && !landed;
    const home = guided ? spotOf(guided) : wanted ? end : null;
    // A closed logo has no size yet, so the star keeps the size of the full stop
    if (guided && home) home.r = (root.querySelector<HTMLElement>(".dot")?.offsetWidth ?? 12) / 2;

    if (!wanted && landed) {
      // Scrolled back up: the text sinks and the star waits outside again
      landed = false;
      started = false;
      star.r = 0;
      gsap.to(reveal, { size: 0, duration: 0.6, overwrite: true });
    }

    if (home) {
      if (!started) {
        // Falls in from the top the first time
        started = true;
        Object.assign(star, { x: home.x, y: guide ? home.y : -home.r * 3 });
      }
      const target = !guide && !flying && pointer ? pointer : home;
      const follow = 1 - Math.exp(-delta / (flying ? 120 : 160));
      const dx = (target.x - star.x) * follow;
      const dy = (target.y - star.y) * follow;
      star.x += dx;
      star.y += dy;
      star.r += (home.r - star.r) * follow;

      const moved = Math.hypot(dx, dy);
      if (moved > 0.4) water.press(star.x, star.y, Math.max(star.r, 12), Math.min(moved, 26) * 0.005);
      else if (time > nextRing) {
        water.press(star.x, star.y, Math.max(star.r, 14), 0.14);
        nextRing = time + 3;
      }

      if (flying && Math.hypot(home.x - star.x, home.y - star.y) < 14) {
        water.press(home.x, home.y, home.r * 2.4, 0.8);
        landed = true;
        nextRing = time + 3;
        gsap.to(reveal, { size: Math.hypot(width, height) + 220, duration: 1.5, ease: "power1.out", overwrite: true });
      }
    }

    water.draw(time, delta, {
      uNight: night ? 1 : 0,
      uStar: [star.x, star.y + Math.sin(time * 1.6) * star.r * 0.12, star.r],
      uReveal: reveal.size,
      uLand: [end?.x ?? 0, end?.y ?? 0],
    });
  };

  const place = (event: PointerEvent) => {
    const box = pin.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const onLink = (event: PointerEvent) => (event.target as Element).closest("a, button") !== null;
  let last: { x: number; y: number } | null = null;
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const now = place(event);
    // Where the star is busy reading, the cursor still leaves its own wake.
    if (guide && last) {
      const moved = Math.hypot(now.x - last.x, now.y - last.y);
      water.press(now.x, now.y, 16, Math.min(moved, 26) * 0.005);
    }
    last = now;
    pointer = onLink(event) ? null : now;
  };
  const onDown = (event: PointerEvent) => {
    if (onLink(event)) return;
    const { x, y } = place(event);
    water.press(x, y, 40, 0.7);
  };
  const onLeave = () => {
    pointer = null;
    last = null;
  };
  // A logo popping open hits the water too
  const onPop = (event: Event) => {
    const { x, y } = spotOf(event.target as Element);
    water.press(x, y, 26, 0.45);
  };
  const stop = () => {
    gsap.ticker.remove(tick);
    root.classList.remove("wet");
  };

  let alive = true;
  const observer = new ResizeObserver(measure);
  document.fonts.ready.then(() => {
    if (!alive) return;
    root.classList.add("wet");
    measure();
    observer.observe(pin);
    gsap.ticker.add(tick);
  });

  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pop", onPop);
  canvas.addEventListener("webglcontextlost", stop);
  return () => {
    alive = false;
    stop();
    observer.disconnect();
    gsap.killTweensOf(reveal);
    root.removeEventListener("pointermove", onMove);
    root.removeEventListener("pointerdown", onDown);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pop", onPop);
    canvas.removeEventListener("webglcontextlost", stop);
  };
}
