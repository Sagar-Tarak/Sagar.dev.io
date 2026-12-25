import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1000px",
      },
    },
    extend: {
      colors: {
        paper: "var(--color-paper)",
        "paper-2": "var(--color-paper-2)",
        "paper-3": "var(--color-paper-3)",
        ink: "var(--color-ink)",
        "ink-2": "var(--color-ink-2)",
        "muted-ink": "var(--color-muted)",
        rule: "var(--color-rule)",
        "rule-2": "var(--color-rule-2)",
        accent: {
          DEFAULT: "var(--color-accent)",
          ink: "var(--color-accent-ink)",
          soft: "var(--color-accent-soft)",
        },
        cool: {
          DEFAULT: "var(--color-cool)",
          soft: "var(--color-cool-soft)",
        },
        ok: {
          DEFAULT: "var(--color-ok)",
          soft: "var(--color-ok-soft)",
        },
        bad: {
          DEFAULT: "var(--color-bad)",
          soft: "var(--color-bad-soft)",
        },
        "ghost-pink": "var(--color-ghost-pink)",
        "arcade-white": "var(--color-arcade-white)",
        "arcade-dark": "var(--color-arcade-dark)",
        border: "var(--color-rule)",
        input: "var(--color-rule)",
        ring: "var(--color-focus)",
        background: "var(--color-paper)",
        foreground: "var(--color-ink)",
        primary: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-ink)",
        },
        secondary: {
          DEFAULT: "var(--color-paper-3)",
          foreground: "var(--color-ink-2)",
        },
        destructive: {
          DEFAULT: "var(--color-bad)",
          foreground: "var(--color-paper)",
        },
        muted: {
          DEFAULT: "var(--color-paper-2)",
          foreground: "var(--color-muted)",
        },
        card: {
          DEFAULT: "var(--color-paper-2)",
          foreground: "var(--color-ink)",
        },
        popover: {
          DEFAULT: "var(--color-paper-2)",
          foreground: "var(--color-ink)",
        },
      },
      borderRadius: {
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
        lg: "var(--radius-card)",
        md: "calc(var(--radius-card) - 2px)",
        sm: "calc(var(--radius-card) - 4px)",
      },
      fontFamily: {
        sans: [
          "Host Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Host Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "Atkinson Hyperlegible Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
