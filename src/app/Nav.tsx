"use client";

import { useEffect, useState } from "react";

export const nav = ["Work", "Experience", "Stack", "Contact"];

/** Shows up after the hero, only while scrolling back up. */
export function FloatingNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setVisible(y < last && y > window.innerHeight * 1.9);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav aria-label="Quick" inert={!visible} data-visible={visible} className="floating-nav tone-dark bg-paper text-ink">
      <ul className="flex text-[15px] font-medium">
        {nav.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="block rounded-full px-2.5 py-2 min-[360px]:px-3.5 transition-colors hover:bg-ink hover:text-paper sm:px-5"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
