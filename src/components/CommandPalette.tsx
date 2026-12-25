import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Copy,
  Check,
  Moon,
  Sun,
  Printer,
  ArrowRight,
  ExternalLink,
  Code2,
  Terminal as TerminalIcon,
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  theme: "light" | "dark";
  onSelectSkill: (skill: string | null) => void;
  onReplayBoot?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onToggleTheme,
  theme,
  onSelectSkill,
  onReplayBoot,
}) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // open triggered from parent
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const email = "sagartarak.dev@gmail.com";

  const allItems = [
    {
      id: "about",
      category: "Navigation",
      label: "About & Engineering Profile",
      icon: ArrowRight,
      action: () => {
        onClose();
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "stack",
      category: "Navigation",
      label: "Technologies & Runtime Matrix",
      icon: Code2,
      action: () => {
        onClose();
        document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "projects",
      category: "Navigation",
      label: "Featured Projects Index",
      icon: ArrowRight,
      action: () => {
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "contact",
      category: "Navigation",
      label: "Contact & Communications",
      icon: ArrowRight,
      action: () => {
        onClose();
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "copy-email",
      category: "Actions",
      label: `Copy Email (${email})`,
      icon: copied ? Check : Copy,
      action: () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 800);
      },
    },
    {
      id: "print",
      category: "Actions",
      label: "Print / Save Resume as PDF",
      icon: Printer,
      action: () => {
        onClose();
        setTimeout(() => window.print(), 200);
      },
    },
    {
      id: "replay-boot",
      category: "Actions",
      label: "Replay ASCII Terminal Boot Sequence",
      icon: TerminalIcon,
      action: () => {
        onClose();
        if (onReplayBoot) onReplayBoot();
      },
    },
    {
      id: "theme",
      category: "Preferences",
      label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
      icon: theme === "dark" ? Sun : Moon,
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: "github",
      category: "External",
      label: "Visit GitHub Profile (Sagar-Tarak)",
      icon: ExternalLink,
      action: () => {
        window.open("https://github.com/Sagar-Tarak", "_blank");
        onClose();
      },
    },
    {
      id: "linkedin",
      category: "External",
      label: "Visit LinkedIn Profile",
      icon: ExternalLink,
      action: () => {
        window.open("https://linkedin.com/in/sagar-tarak", "_blank");
        onClose();
      },
    },
    {
      id: "filter-react",
      category: "Skill Filters",
      label: "Filter Projects: React",
      icon: Code2,
      action: () => {
        onSelectSkill("React.js");
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "filter-ts",
      category: "Skill Filters",
      label: "Filter Projects: TypeScript",
      icon: Code2,
      action: () => {
        onSelectSkill("TypeScript");
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "filter-tailwind",
      category: "Skill Filters",
      label: "Filter Projects: Tailwind CSS",
      icon: Code2,
      action: () => {
        onSelectSkill("Tailwind CSS");
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];

  const filteredItems = query.trim()
    ? allItems.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-paper-3/80 transition-opacity duration-150"
      />

      {/* Palette Surface */}
      <div className="relative w-full max-w-lg rounded-card border border-rule-2 bg-paper overflow-hidden z-10 transition-transform duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-rule bg-paper-2/40">
          <Search className="h-4 w-4 text-muted-ink shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search commands, navigate, or filter skills..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted-ink outline-none border-none"
          />
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-rule font-mono text-[10px] text-muted-ink bg-paper">
            ESC
          </kbd>
        </div>

        {/* Command Items List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-6 text-center text-xs font-mono text-muted-ink">
              No matching commands or destinations found.
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-pill text-xs sm:text-sm text-left transition-colors duration-150 ${
                    isSelected
                      ? "bg-paper-2 text-accent border border-rule"
                      : "text-ink hover:bg-paper-2/60 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="h-4 w-4 shrink-0 text-muted-ink" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-ink shrink-0">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Helper */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-rule bg-paper-2/30 text-[11px] font-mono text-muted-ink">
          <span>Navigate with ↑↓ and Enter</span>
          <span>ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
};
