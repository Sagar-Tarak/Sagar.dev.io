import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TechStackGrid } from "@/components/TechStackGrid";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { TerminalPreloader } from "@/components/TerminalPreloader";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const [activeTab, setActiveTab] = useState("about");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-accent/20 selection:text-ink">
      {/* ASCII Terminal Boot Sequence */}
      {showPreloader && (
        <TerminalPreloader onComplete={() => setShowPreloader(false)} />
      )}

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCommand={() => setIsCommandOpen(true)}
      />

      <main className="mx-auto w-full max-w-5xl px-6 sm:px-10 py-10 sm:py-16">
        <HeroSection />
        <section id="stack" className="py-16 border-t border-rule scroll-mt-20">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-ink">
              Technologies
            </h2>
            <p className="text-sm sm:text-base text-muted-ink mt-1.5 leading-relaxed">
              Core runtime environments, database engines, client frameworks, and development tooling. Click any skill to highlight projects built with it.
            </p>
          </div>
          <TechStackGrid
            selectedSkill={selectedSkill}
            onSelectSkill={setSelectedSkill}
          />
        </section>
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
        />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onToggleTheme={() => toggleTheme()}
        theme={theme}
        onSelectSkill={setSelectedSkill}
        onReplayBoot={() => setShowPreloader(true)}
      />
    </div>
  );
}
