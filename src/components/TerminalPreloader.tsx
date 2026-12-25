import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

interface TerminalPreloaderProps {
  onComplete: () => void;
}

interface BootLog {
  time: string;
  text: string;
}

const BOOT_LOGS: BootLog[] = [
  { time: "[0.00s]", text: "Hardware POST check: Matrix Engine active" },
  { time: "[0.35s]", text: "Memory 32768 MB OK · Bus channels verified" },
  { time: "[0.75s]", text: "Mounting core runtime: React 18, TypeScript" },
  { time: "[1.20s]", text: "Registering data layer: PostgreSQL, Redis" },
  { time: "[1.65s]", text: "Loading engineering specs & featured projects" },
  { time: "[2.05s]", text: "Security handshake verified · Session nominal" },
  { time: "[2.35s]", text: "All systems ready · Handing off to portfolio" },
];

// Pure 14x14 Pac-Man Ghost SVG Sprite (Fixed Aspect Ratio, Authentic Arcade Colors)
export const PacmanGhostSprite: React.FC<{
  fillColor: string;
  isScared?: boolean;
  eyeDirection?: "left" | "right";
  wiggle?: boolean;
  bob?: boolean;
}> = ({
  fillColor,
  isScared = false,
  eyeDirection = "right",
  wiggle = false,
  bob = false,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center transition-transform duration-100 ${
        bob ? "-translate-y-0.5" : "translate-y-0.5"
      }`}
    >
      <svg
        viewBox="0 0 14 14"
        className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 select-none overflow-visible"
        aria-hidden="true"
      >
        {/* Ghost Body */}
        <path
          d={
            wiggle
              ? "M 0 6 C 0 2.5 3 0 7 0 C 11 0 14 2.5 14 6 L 14 14 L 11.5 12 L 9.5 14 L 7 12 L 4.5 14 L 2.5 12 L 0 14 Z"
              : "M 0 6 C 0 2.5 3 0 7 0 C 11 0 14 2.5 14 6 L 14 12.5 L 12 14 L 9.5 12 L 7 14 L 4.5 12 L 2 14 L 0 12.5 Z"
          }
          style={{ fill: isScared ? "var(--color-cool)" : fillColor }}
        />

        {/* Eyes & Mouth */}
        {isScared ? (
          <>
            <rect x="3.5" y="4.5" width="2" height="2" style={{ fill: "var(--color-accent)" }} />
            <rect x="8.5" y="4.5" width="2" height="2" style={{ fill: "var(--color-accent)" }} />
            <path
              d="M 2.5 10 L 4.5 8.5 L 6.5 10 L 8.5 8.5 L 10.5 10 L 11.5 9"
              stroke="var(--color-accent)"
              strokeWidth="1"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : (
          <>
            {/* White Eye Sclera */}
            <ellipse
              cx="4.5"
              cy="5.5"
              rx="2"
              ry="2.6"
              style={{ fill: "var(--color-arcade-white)" }}
            />
            <ellipse
              cx="9.5"
              cy="5.5"
              rx="2"
              ry="2.6"
              style={{ fill: "var(--color-arcade-white)" }}
            />
            {/* Dark Pupil */}
            <circle
              cx={eyeDirection === "left" ? 3.8 : 5.2}
              cy="5.5"
              r="1.1"
              style={{ fill: "var(--color-arcade-dark)" }}
            />
            <circle
              cx={eyeDirection === "left" ? 8.8 : 10.2}
              cy="5.5"
              r="1.1"
              style={{ fill: "var(--color-arcade-dark)" }}
            />
          </>
        )}
      </svg>
    </div>
  );
};

// Pure 14x14 Pac-Man Player SVG Sprite
export const PacmanPlayerSprite: React.FC<{
  mouthOpen: boolean;
}> = ({ mouthOpen }) => {
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        viewBox="0 0 14 14"
        className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 select-none overflow-visible"
        aria-hidden="true"
      >
        <path
          d={
            mouthOpen
              ? "M 7 7 L 14 3 A 7 7 0 1 0 14 11 Z"
              : "M 7 7 L 14 5.5 A 7 7 0 1 0 14 8.5 Z"
          }
          style={{ fill: "var(--color-accent)" }}
        />
      </svg>
    </div>
  );
};

export const TerminalPreloader: React.FC<TerminalPreloaderProps> = ({ onComplete }) => {
  const [activeLogIndex, setActiveLogIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [wiggle, setWiggle] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(true);
  const [bob, setBob] = useState(false);
  const isExiting = useRef(false);
  const preloaderRef = useRef<HTMLDivElement | null>(null);

  // Smooth automatic transition into the site
  const handleCompleteExit = () => {
    if (isExiting.current) return;
    isExiting.current = true;
    if (preloaderRef.current) {
      gsap.to(preloaderRef.current, {
        yPercent: -100,
        opacity: 0.95,
        duration: 0.5,
        ease: "power4.inOut",
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    if (isExiting.current) return;
    isExiting.current = true;
    if (preloaderRef.current) {
      gsap.to(preloaderRef.current, {
        opacity: 0,
        duration: 0.16,
        ease: "power2.out",
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return;
    }

    // Staggered boot logs
    const logTimeouts: ReturnType<typeof setTimeout>[] = [];
    const logDelays = [80, 380, 780, 1200, 1600, 1980, 2300];

    logDelays.forEach((delay, idx) => {
      const t = setTimeout(() => {
        setActiveLogIndex(idx + 1);
      }, delay);
      logTimeouts.push(t);
    });

    // Feet wiggle interval
    const wiggleInterval = setInterval(() => {
      setWiggle((prev) => !prev);
    }, 130);

    // Floating bob interval
    const bobInterval = setInterval(() => {
      setBob((prev) => !prev);
    }, 200);

    // Pac-Man mouth chomp interval
    const chompInterval = setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 110);

    // Fluid progress progression (from 0% to 100% in ~2.4s)
    const startTime = Date.now();
    const duration = 2400; // ms

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(progressInterval);
      }
    }, 24);

    // Automatic entry into site once 100% is reached (no keypress needed!)
    const autoExitTimeout = setTimeout(() => {
      handleCompleteExit();
    }, 2650);

    return () => {
      clearInterval(progressInterval);
      clearInterval(wiggleInterval);
      clearInterval(bobInterval);
      clearInterval(chompInterval);
      clearTimeout(autoExitTimeout);
      logTimeouts.forEach((t) => clearTimeout(t));
    };
  }, [onComplete]);

  // Loading Bar Pac-Man & Ghost Telemetry
  const isScaredPhase = progress >= 82;
  const pellets = [16, 30, 44, 58, 72];
  const powerPelletPct = 82;

  // Ghost eaten check in scared phase
  const blinkyEaten = isScaredPhase && progress >= 86;
  const pinkyEaten = isScaredPhase && progress >= 90;
  const inkyEaten = isScaredPhase && progress >= 94;
  const clydeEaten = isScaredPhase && progress >= 98;

  // Recent 2 logs for clean minimal layout
  const visibleLogs = BOOT_LOGS.slice(Math.max(0, activeLogIndex - 2), activeLogIndex);

  return (
    <div
      ref={preloaderRef}
      id="terminal-preloader"
      role="dialog"
      aria-label="System Bootloader"
      tabIndex={-1}
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-paper p-6 sm:p-12 font-mono text-ink select-none overflow-hidden"
    >
      {/* CRT Scanline Phosphor Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, var(--color-ink) 0px, var(--color-ink) 1px, transparent 1px, transparent 3px)",
        }}
        aria-hidden="true"
      />

      {/* Top Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between text-xs text-muted-ink border-b border-rule/60 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-bad/80 border border-bad/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80 border border-accent/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-ok/80 border border-ok/30" />
          </div>
          <span className="text-ink font-medium">SYSTEM BOOT // ARCADE KERNEL</span>
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded border border-rule text-[10px] text-accent bg-paper-2">
            v2.6.4
          </span>
        </div>

        <button
          onClick={handleSkip}
          aria-label="Skip loading animation"
          className="px-2.5 py-1 rounded border border-rule text-[11px] text-muted-ink hover:text-accent hover:border-rule-2 transition-colors duration-150 flex items-center gap-1"
        >
          <span>Skip</span>
          <span>&rarr;</span>
        </button>
      </div>

      {/* Main Stage: Pure, Clean & Minimal */}
      <div className="relative z-10 my-auto max-w-xl w-full mx-auto space-y-6">
        {/* Status Line */}
        <div className="flex items-center justify-between text-xs font-mono text-muted-ink border-b border-rule/40 pb-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-ping" aria-hidden="true" />
            <span className="text-ink font-medium">system initialization</span>
            <span className="text-muted-ink hidden xs:inline">
              {isScaredPhase ? "· ghosts vulnerable" : "· pac-fleet active"}
            </span>
          </div>
          <span className="text-accent font-bold text-sm">{progress}%</span>
        </div>

        {/* PAC-MAN & GHOST LOADING BAR */}
        <div className="relative w-full pt-8 pb-1">
          {/* Pac-Man Character (Positioned directly at leading edge of fill) */}
          <div
            className="absolute top-0 -translate-x-1/2 transition-[left] duration-75 ease-linear pointer-events-none z-20"
            style={{ left: `${progress}%` }}
          >
            <PacmanPlayerSprite mouthOpen={mouthOpen} />
          </div>

          {/* Ghost 1: Blinky (Red) */}
          {progress > 3 && (
            <div
              className="absolute top-0 -translate-x-1/2 transition-[left] duration-75 ease-linear pointer-events-none z-10"
              style={{ left: `${Math.max(0, progress - 6)}%` }}
            >
              {blinkyEaten ? (
                <span className="text-[10px] font-mono font-bold text-cool">200</span>
              ) : (
                <PacmanGhostSprite
                  fillColor="var(--color-bad)"
                  isScared={isScaredPhase}
                  wiggle={wiggle}
                  bob={bob}
                />
              )}
            </div>
          )}

          {/* Ghost 2: Pinky (Pink) */}
          {progress > 8 && (
            <div
              className="absolute top-0 -translate-x-1/2 transition-[left] duration-75 ease-linear pointer-events-none z-10"
              style={{ left: `${Math.max(0, progress - 12)}%` }}
            >
              {pinkyEaten ? (
                <span className="text-[10px] font-mono font-bold text-cool">400</span>
              ) : (
                <PacmanGhostSprite
                  fillColor="var(--color-ghost-pink)"
                  isScared={isScaredPhase}
                  wiggle={!wiggle}
                  bob={!bob}
                />
              )}
            </div>
          )}

          {/* Ghost 3: Inky (Cyan) */}
          {progress > 14 && (
            <div
              className="absolute top-0 -translate-x-1/2 transition-[left] duration-75 ease-linear pointer-events-none z-10"
              style={{ left: `${Math.max(0, progress - 18)}%` }}
            >
              {inkyEaten ? (
                <span className="text-[10px] font-mono font-bold text-cool">800</span>
              ) : (
                <PacmanGhostSprite
                  fillColor="var(--color-cool)"
                  isScared={isScaredPhase}
                  wiggle={wiggle}
                  bob={bob}
                />
              )}
            </div>
          )}

          {/* Ghost 4: Clyde (Amber) */}
          {progress > 20 && (
            <div
              className="absolute top-0 -translate-x-1/2 transition-[left] duration-75 ease-linear pointer-events-none z-10"
              style={{ left: `${Math.max(0, progress - 24)}%` }}
            >
              {clydeEaten ? (
                <span className="text-[10px] font-mono font-bold text-cool">1600</span>
              ) : (
                <PacmanGhostSprite
                  fillColor="var(--color-accent)"
                  isScared={isScaredPhase}
                  wiggle={!wiggle}
                  bob={!bob}
                />
              )}
            </div>
          )}

          {/* Visible Glowing Progress Track */}
          <div className="relative w-full h-3 sm:h-3.5 bg-paper-3 rounded-full border border-rule/80 overflow-hidden shadow-inner">
            {/* Bright, Vibrant Amber Fill Bar */}
            <div
              className="h-full rounded-full transition-[width] duration-75 ease-linear relative"
              style={{
                width: `${progress}%`,
                backgroundColor: "var(--color-accent)",
                boxShadow: "0 0 12px var(--color-accent)",
              }}
            />

            {/* Pellets along unfilled track */}
            {pellets.map((pct) => (
              <span
                key={pct}
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-rule-2 transition-opacity duration-150 ${
                  progress >= pct ? "opacity-0" : "opacity-80"
                }`}
                style={{ left: `${pct}%` }}
              />
            ))}

            {/* Power Pellet at 82% */}
            <span
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-accent transition-opacity duration-150 ${
                progress >= powerPelletPct ? "opacity-0" : "opacity-100 animate-pulse"
              }`}
              style={{ left: `${powerPelletPct}%` }}
            />
          </div>
        </div>

        {/* Compact 2-Line Real-Time Terminal Log Ticker */}
        <div className="space-y-1 text-xs font-mono text-ink-2 min-h-[44px]">
          {visibleLogs.map((log, idx) => (
            <div key={idx} className="flex items-center gap-2 leading-relaxed">
              <span className="text-accent">&gt;</span>
              <span className="text-muted-ink shrink-0">{log.time}</span>
              <span className="text-ink-2 truncate">{log.text}</span>
              <span className="text-ok font-semibold shrink-0 ml-auto">[OK]</span>
            </div>
          ))}
          {progress < 100 && (
            <div className="flex items-center gap-2 text-xs text-muted-ink">
              <span className="text-accent">&gt;</span>
              <span>loading system assets</span>
              <span className="inline-block w-1.5 h-3 bg-accent animate-pulse" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Footer Telemetry */}
      <div className="relative z-10 flex items-center justify-between text-xs text-muted-ink border-t border-rule/60 pt-3.5">
        <span>STATUS: {progress < 100 ? "INITIALIZING RUNTIME" : "STAGE CLEARED"}</span>
        <span className="text-accent font-medium">
          {progress < 100 ? "ENTERING AUTOMATICALLY..." : "LAUNCHING..."}
        </span>
      </div>
    </div>
  );
};
