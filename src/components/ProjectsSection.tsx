import React, { useRef } from "react";
import { projects } from "@/data/projects";
import { ArrowUpRight, FilterX } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  selectedSkill?: string | null;
  onClearSkill?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedSkill,
  onClearSkill,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!sectionRef.current) return;

    gsap.from(".project-heading", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 14,
      opacity: 0,
      duration: 0.45,
      ease: "power2.out",
    });

    gsap.from(".project-card", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.5,
      ease: "power2.out",
    });
  }, { scope: sectionRef });

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const arrow = e.currentTarget.querySelector(".project-arrow");
    if (arrow) {
      gsap.to(arrow, { x: 2, y: -2, scale: 1.1, duration: 0.16, ease: "power2.out" });
    }
  };

  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const arrow = e.currentTarget.querySelector(".project-arrow");
    if (arrow) {
      gsap.to(arrow, { x: 0, y: 0, scale: 1, duration: 0.16, ease: "power2.out" });
    }
  };

  const isMatch = (project: (typeof projects)[0]) => {
    if (!selectedSkill) return true;
    const target = selectedSkill.toLowerCase().replace(/\.js$/, "");
    return project.tags.some((tag) => {
      const t = tag.toLowerCase().replace(/\.js$/, "");
      return t.includes(target) || target.includes(t);
    });
  };

  const matchCount = projects.filter(isMatch).length;

  return (
    <section ref={sectionRef} id="projects" className="py-16 sm:py-20 border-t border-rule scroll-mt-20">
      <div className="project-heading mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-ink">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-muted-ink mt-2 leading-relaxed max-w-xl">
            Live web applications, digital platforms, and design experiences. Built with modern frontend engineering and clean architectures.
          </p>
        </div>

        <span className="text-xs font-mono text-muted-ink hidden sm:inline">
          {projects.length} SHIPPED WORKS
        </span>
      </div>

      {/* Active Filter Banner */}
      {selectedSkill && (
        <div className="flex items-center justify-between px-4 py-3 mb-8 rounded-card border border-accent/40 bg-accent/10 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="text-muted-ink">Filtered by skill:</span>
            <span className="font-mono font-medium text-accent">
              {selectedSkill}
            </span>
            <span className="text-muted-ink">
              ({matchCount} {matchCount === 1 ? "project" : "projects"})
            </span>
          </div>
          {onClearSkill && (
            <button
              onClick={onClearSkill}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-rule bg-paper text-ink hover:text-accent hover:border-rule-2 transition-colors duration-150 text-xs font-mono"
            >
              <FilterX size={13} aria-hidden="true" />
              <span>Clear filter</span>
            </button>
          )}
        </div>
      )}

      {/* Visual Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((project, index) => {
          const num = String(index + 1).padStart(2, "0");
          const matches = isMatch(project);
          const isFeaturedFirst = index === 0;

          return (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              className={`project-card group flex flex-col rounded-card border overflow-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                isFeaturedFirst ? "md:col-span-2" : ""
              } ${
                selectedSkill
                  ? matches
                    ? "border-accent/80 bg-paper-2 ring-1 ring-accent/30 opacity-100"
                    : "border-rule/40 bg-paper-2/20 opacity-30 hover:opacity-80"
                  : "border-rule bg-paper-2/50 hover:border-rule-2 hover:bg-paper-2"
              }`}
            >
              {/* Project Mockup Screenshot */}
              <div
                className={`relative w-full bg-paper-3 overflow-hidden border-b border-rule/50 ${
                  isFeaturedFirst ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />

                <div className="project-arrow absolute top-3.5 right-3.5 p-2 rounded-full bg-paper/85 border border-rule/60 text-muted-ink group-hover:text-accent group-hover:border-accent transition-colors duration-150">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              {/* Card Meta & Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-accent mb-2">
                    <span>[{num}]</span>
                    <span className="text-rule-2">/</span>
                    <span className="text-muted-ink uppercase">Live Project</span>
                  </div>

                  <h3 className="text-lg sm:text-2xl font-medium text-ink group-hover:text-accent transition-colors duration-150">
                    {project.name}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-ink mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-ink-2 px-2.5 py-0.5 rounded-pill border border-rule/70 bg-paper-3/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
