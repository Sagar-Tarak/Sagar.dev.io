import React, { useRef } from "react";
import { techStackData } from "@/data/stack";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface TechStackGridProps {
  selectedSkill?: string | null;
  onSelectSkill?: (skill: string | null) => void;
}

export const TechStackGrid: React.FC<TechStackGridProps> = ({
  selectedSkill,
  onSelectSkill,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!containerRef.current) return;

    gsap.from(".tech-layer-row", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      y: 14,
      opacity: 0,
      duration: 0.45,
      stagger: 0.08,
      ease: "power2.out",
    });
  }, { scope: containerRef });

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const badge = e.currentTarget;
    const icon = badge.querySelector(".tech-icon");
    gsap.to(badge, {
      y: -2,
      duration: 0.16,
      ease: "power2.out",
    });
    if (icon) {
      gsap.to(icon, {
        scale: 1.15,
        duration: 0.16,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const badge = e.currentTarget;
    const icon = badge.querySelector(".tech-icon");
    gsap.to(badge, {
      y: 0,
      duration: 0.16,
      ease: "power2.out",
    });
    if (icon) {
      gsap.to(icon, {
        scale: 1,
        duration: 0.16,
        ease: "power2.out",
      });
    }
  };

  return (
    <div ref={containerRef} className="space-y-6">
      {techStackData.map((category) => (
        <div
          key={category.category}
          className="tech-layer-row flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8 pb-5 border-b border-rule/50 last:border-b-0"
        >
          <div className="w-32 sm:w-40 shrink-0 pt-1">
            <span className="text-sm font-mono text-muted-ink">
              {category.category}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 flex-1">
            {category.items.map((tech) => {
              const Icon = tech.icon;
              const isSelected = selectedSkill === tech.name;
              return (
                <a
                  key={tech.name}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onClick={(e) => {
                    if (onSelectSkill) {
                      e.preventDefault();
                      onSelectSkill(isSelected ? null : tech.name);
                    }
                  }}
                  className={`group inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-pill border active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-rule/70 bg-paper-2/60 text-ink-2 hover:border-rule-2 hover:bg-paper-2 hover:text-accent"
                  }`}
                  title={`Click to filter projects by ${tech.name}`}
                >
                  <span className="tech-icon inline-flex items-center justify-center shrink-0">
                    <Icon size={15} className="shrink-0" />
                  </span>
                  <span>{tech.name}</span>
                  {isSelected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};
