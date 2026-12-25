import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-rule mt-12">
      <div className="mx-auto flex max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-6 sm:px-10">
        <p className="font-mono text-xs sm:text-sm text-muted-ink">
          © 2026 Sagar Tarak
        </p>
        <p className="font-mono text-xs text-muted-ink">
          Engineered with precision and discipline
        </p>
      </div>
    </footer>
  );
};
