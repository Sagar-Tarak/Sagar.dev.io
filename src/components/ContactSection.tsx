import React, { useRef, useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const copyBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copied, setCopied] = useState(false);
  const email = "sagartarak.dev@gmail.com";

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!sectionRef.current) return;

    gsap.from(".contact-reveal", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 14,
      opacity: 0,
      stagger: 0.08,
      duration: 0.45,
      ease: "power2.out",
    });
  }, { scope: sectionRef });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);

    if (copyBtnRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.timeline()
        .to(copyBtnRef.current, { scale: 0.94, duration: 0.08, ease: "power2.in" })
        .to(copyBtnRef.current, { scale: 1.05, duration: 0.16, ease: "back.out(2)" })
        .to(copyBtnRef.current, { scale: 1, duration: 0.12, ease: "power2.out" });
    }

    setTimeout(() => setCopied(false), 2400);
  };

  const handleBtnHover = (e: React.MouseEvent<HTMLElement>, enter: boolean) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to(e.currentTarget, {
      y: enter ? -2 : 0,
      duration: 0.15,
      ease: "power2.out",
    });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-16 border-t border-rule scroll-mt-20">
      <div className="contact-reveal rounded-card border border-rule bg-paper-2/50 p-8 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-ink mb-3">
          Get in Touch
        </h2>
        <p className="text-base sm:text-lg text-ink-2 mb-8 max-w-xl leading-relaxed">
          Want to discuss full-stack architecture, collaborate on a project, or just say hi? Feel free to reach out.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${email}`}
            onMouseEnter={(e) => handleBtnHover(e, true)}
            onMouseLeave={(e) => handleBtnHover(e, false)}
            className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium rounded-pill bg-accent text-accent-ink hover:opacity-95 active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent transition-opacity duration-150"
          >
            <Mail className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span>Send an Email</span>
          </a>

          <button
            ref={copyBtnRef}
            onClick={handleCopyEmail}
            onMouseEnter={(e) => handleBtnHover(e, true)}
            onMouseLeave={(e) => handleBtnHover(e, false)}
            className="inline-flex items-center gap-2.5 px-5 py-3 text-sm sm:text-base rounded-pill border border-rule bg-paper text-muted-ink hover:text-ink hover:border-rule-2 hover:bg-paper-2 active:translate-y-px focus-visible:outline-2 focus-visible:outline-accent transition-colors duration-150"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 sm:h-5 sm:w-5 text-ok" aria-hidden="true" />
                <span className="text-ok font-mono text-xs sm:text-sm">Copied to clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm">{email}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
