import React, { useRef, useEffect, useState } from "react";
import { Moon, Sun, Command } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface NavbarProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  onOpenCommand?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab = "about",
  setActiveTab,
  onOpenCommand,
}) => {
  const { theme, toggleTheme } = useTheme();
  const navRef = useRef<HTMLElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  const [timeString, setTimeString] = useState("");

  // Live IST clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setTimeString(`${now.toLocaleTimeString("en-GB", options)} IST`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!navRef.current) return;

    gsap.from(navRef.current, {
      y: -14,
      opacity: 0,
      duration: 0.45,
      ease: "power2.out",
    });
  }, { scope: navRef });

  useEffect(() => {
    if (!setActiveTab) return;
    const sectionIds = ["about", "stack", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveTab]);

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Stack", id: "stack" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (setActiveTab) setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 64;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navOffset);
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const handleToggleClick = (e: React.MouseEvent) => {
    if (iconRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.timeline()
        .to(iconRef.current, { rotate: 180, scale: 0.8, duration: 0.16, ease: "power2.in", onComplete: () => toggleTheme(e) })
        .to(iconRef.current, { scale: 1, duration: 0.22, ease: "back.out(1.8)" });
    } else {
      toggleTheme(e);
    }
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-paper border-b border-rule transition-colors duration-150"
    >
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6 sm:px-10">
        <div className="flex items-center gap-4">
          <a
            href="#about"
            onClick={(e) => handleNavClick("about", e)}
            className="text-xl font-medium tracking-tight text-ink hover:opacity-85 focus-visible:outline-2 focus-visible:outline-accent active:translate-y-px transition-opacity duration-150"
          >
            st<span className="text-accent font-semibold">.</span>
          </a>
          {timeString && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill border border-rule/60 bg-paper-2/60 font-mono text-[11px] text-muted-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden="true" />
              {timeString}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm sm:text-base">
          <nav className="flex items-center gap-3 sm:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(link.id, e)}
                className={`group relative py-1 focus-visible:outline-2 focus-visible:outline-accent active:translate-y-px transition-colors duration-150 ${
                  activeTab === link.id
                    ? "text-ink font-medium"
                    : "text-muted-ink hover:text-ink"
                }`}
              >
                <span>{link.label}</span>
                {activeTab === link.id ? (
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-accent rounded-pill scale-x-100 origin-left transition-transform duration-200" />
                ) : (
                  <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-rule-2 rounded-pill scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-200" />
                )}
              </a>
            ))}
          </nav>

          {/* Command Palette Trigger */}
          {onOpenCommand && (
            <button
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill border border-rule bg-paper-2/70 text-xs font-mono text-muted-ink hover:text-ink hover:border-rule-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent transition-colors duration-150"
              title="Command Palette (⌘K)"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span className="hidden md:inline">⌘K</span>
            </button>
          )}

          <button
            onClick={handleToggleClick}
            aria-label="Toggle theme"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-pill border border-rule text-muted-ink hover:text-ink hover:border-rule-2 hover:bg-paper-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent transition-colors duration-150"
          >
            <span ref={iconRef} className="flex items-center justify-center">
              {theme === "dark" ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
