import React, { useState } from "react";
import { GitHubIcon, LinkedInIcon } from "./TechIcons";
import { ArrowUpRight, Copy, Check } from "lucide-react";

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sagartarak.dev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="pt-12 sm:pt-20 pb-16 sm:pb-24 scroll-mt-20">
      <div className="max-w-2xl space-y-6 sm:space-y-8">
        {/* Name & Subtitle */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-ink">
            Sagar Tarak
          </h1>
          <p className="text-base sm:text-lg text-muted-ink font-mono">
            Frontend &amp; full-stack web developer based in Bengaluru, India.
          </p>
        </div>

        {/* Genuine, Down-to-Earth Narrative */}
        <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-muted-ink font-normal">
          <p>
            I build clean, fast, and thoughtful web applications. Most of my daily work centers around <span className="text-ink font-medium">React</span>, <span className="text-ink font-medium">TypeScript</span>, and <span className="text-ink font-medium">Node.js</span>.
          </p>
          <p>
            I care about good design, responsive interactions, and writing code that is simple and easy to maintain. When I&#x2019;m not coding, I enjoy customizing my Linux environment and exploring developer tools.
          </p>
        </div>

        {/* Clean, Understated Action & Social Links */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-mono pt-2 border-t border-rule/40">
          <a
            href="#projects"
            className="text-ink hover:text-accent font-medium transition-colors duration-150"
          >
            Projects &darr;
          </a>

          <a
            href="https://github.com/Sagar-Tarak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-ink hover:text-ink transition-colors duration-150"
          >
            <GitHubIcon size={14} aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight size={11} className="text-muted-ink" aria-hidden="true" />
          </a>

          <a
            href="https://linkedin.com/in/sagar-tarak"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-ink hover:text-ink transition-colors duration-150"
          >
            <LinkedInIcon size={14} aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight size={11} className="text-muted-ink" aria-hidden="true" />
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-muted-ink hover:text-accent transition-colors duration-150 cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={13} className="text-ok" aria-hidden="true" />
                <span className="text-ok">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden="true" />
                <span>sagartarak.dev@gmail.com</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
