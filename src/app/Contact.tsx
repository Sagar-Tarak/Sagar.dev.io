"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CopyEmail } from "./CopyEmail";
import { startSea } from "./sea";

gsap.registerPlugin(useGSAP);

const socials = [
  { name: "GitHub", url: "https://github.com/Sagar-Tarak" },
  { name: "LinkedIn", url: "https://linkedin.com/in/sagar-tarak" },
];

/** Same water, now light: the star has become the sea, and a blue one lands as the last full stop. */
export function Contact({ email, resume }: { email: string; resume: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const footer = root.current;
      if (!footer) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stop = startSea({
          root: footer,
          pin: footer,
          night: false,
          text: footer.querySelector<HTMLElement>("[data-float]")!,
          ready: () => footer.getBoundingClientRect().top < window.innerHeight * 0.3,
        });
        return () => stop?.();
      });
    },
    { scope: root }
  );

  return (
    <footer
      ref={root}
      id="contact"
      data-dot
      className="tone-light shell relative flex min-h-svh flex-col bg-paper pb-8 pt-20 text-ink sm:pt-24 [&>:not(canvas)]:relative"
    >
      <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <h2 className="-ml-[0.05em] whitespace-nowrap text-[22vw] leading-[0.85] tracking-[-0.05em] sm:text-[23vw]">
        <span data-float className="inline-block">
          Let&rsquo;s talk
        </span>
        <i className="dot" aria-hidden="true" />
      </h2>
      <div className="mt-auto grid gap-10 pt-20 lg:grid-cols-3 lg:items-end lg:gap-8">
        <p className="max-w-[30ch] text-xl leading-snug">
          Have a project, a role, or a full-stack problem to think through? Write to me.
        </p>
        <p className="lg:col-span-2">
          <a
            href={`mailto:${email}`}
            className="link text-[clamp(1.5rem,4.6vw,5rem)] font-medium leading-none tracking-[-0.045em]"
          >
            {email}
          </a>
        </p>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 font-medium">
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          <CopyEmail email={email} />
          <a href={resume} target="_blank" className="link">
            Resume
          </a>
          {socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="link">
              {social.name}
            </a>
          ))}
        </div>
        <p>© 2026 Sagar Tarak</p>
      </div>
    </footer>
  );
}
