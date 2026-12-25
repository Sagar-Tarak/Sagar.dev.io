import { ArrowDown, ArrowUp, ArrowUpRight, Command, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { techStackData } from "@/data/stack";
import "./portfolio.css";

const email = "sagartarak.dev@gmail.com";
const github = "https://github.com/Sagar-Tarak";
const linkedin = "https://linkedin.com/in/sagar-tarak";
const sections = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Portfolio() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const commandDialog = useRef<HTMLDialogElement>(null);

  function openCommands() {
    const dialog = commandDialog.current;
    dialog?.showModal();
    dialog?.querySelector("input")?.focus();
  }

  function toggleTheme() {
    const nextTheme = dark ? "light" : "dark";
    setDark(!dark);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // The current page still supports theme switching when storage is blocked.
    }
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k" || event.repeat) return;
      event.preventDefault();
      const dialog = commandDialog.current;
      if (dialog?.open) dialog.close();
      else openCommands();
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus("Couldn’t copy. Select the email address to copy it.");
    }
  }

  function filterBy(skill: string) {
    setSelectedSkill((current) => current === skill ? null : skill);
  }

  const normalize = (value: string) => value.toLowerCase().replace(/\.js$/, "").replace(/\s+apis$/, " api");
  const visibleProjects = projects.filter((project) => !selectedSkill || project.tags.some((tag) => normalize(tag) === normalize(selectedSkill)));

  const availableCommands: { label: string; href?: string; action?: () => void }[] = [
    ...sections.map(({ label, href }) => ({ label: `Go to ${label.toLowerCase()}`, href })),
    { label: "Open GitHub profile", href: github },
    { label: "Open LinkedIn profile", href: linkedin },
    { label: "Copy email", href: "#contact", action: copyEmail },
    { label: dark ? "Use light theme" : "Use dark theme", action: toggleTheme },
    { label: "Print portfolio", action: () => window.print() },
    ...["React.js", "TypeScript", "Tailwind CSS"].map((skill) => ({
      label: `Filter work by ${skill}`, href: "#projects", action: () => setSelectedSkill(skill),
    })),
  ];
  const commands = availableCommands.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead" id="top">
        <div className="container masthead-inner">
          <a className="wordmark" href="#top" aria-label="Sagar Tarak, home">ST</a>
          <nav aria-label="Main navigation">
            {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="masthead-tools">
            <button type="button" className="icon-button" onClick={openCommands} aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K">
              <Command size={16} aria-hidden="true" />
            </button>
            <button type="button" className="icon-button" onClick={toggleTheme} aria-label={dark ? "Use light theme" : "Use dark theme"}>
              {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="container hero" aria-labelledby="portfolio-title">
          <div className="hero-details">
            <p>Frontend and full-stack developer based in Bengaluru, India.</p>
            <a className="button primary" href="#contact">Get in touch</a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="code-mark"><span>{"{"}</span><i /><span>{"}"}</span></span>
          </div>
          <div className="intro-copy">
            <h1 id="portfolio-title">Sagar Tarak</h1>
            <a className="work-jump" href="#projects">Selected work <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="projects" className="container section work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Selected work</h2>
          </div>
          {selectedSkill && (
            <div className="filter-bar">
              <p role="status">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} using {selectedSkill}</p>
              <button className="button" type="button" onClick={() => setSelectedSkill(null)}>Clear filter</button>
            </div>
          )}
          <div className="work-index">
            {visibleProjects.map((project) => (
              <article key={project.name} className="project">
                <a className="project-entry" href={project.url} target="_blank" rel="noreferrer">
                  <div className="project-plate">
                    <img src={project.image} width="1440" height={project.name === "Spylt Clone" ? 711 : 810} loading="lazy" alt="" />
                  </div>
                  <div className="project-copy">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <ul className="project-tags" aria-label="Technologies">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <span className="project-link"><ArrowUpRight size={19} aria-hidden="true" /><span className="visually-hidden">Opens in a new tab</span></span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <div className="container profile-layout">
          <section id="about" className="profile">
            <div className="profile-body">
              <h2>About me</h2>
              <div className="profile-copy">
                <p>I build responsive web applications with React, TypeScript, and Node.js, with an emphasis on maintainable code.</p>
                <p>Off the clock, I customize Linux and explore developer tools.</p>
                <div className="inline-links">
                  <a href={github} target="_blank" rel="noreferrer">GitHub</a>
                  <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
              </div>
            </div>
          </section>

          <section id="stack" className="stack">
            <div className="section-head">
              <h2>Technology stack</h2>
              <p>Filter work by technology.</p>
            </div>
            <a className="stack-results" href="#projects">View {selectedSkill ? `${selectedSkill} projects` : "projects"}</a>
            <dl className="stack-list">
              {techStackData.map(({ category, items }) => (
                <div className="stack-row" key={category}>
                  <dt>{category}</dt>
                  <dd>
                    {items.map(({ name, url }) => (
                      <span className="stack-item" key={name}>
                        <button type="button" aria-pressed={selectedSkill === name} onClick={() => filterBy(name)}>{name}</button>
                        <a href={url} target="_blank" rel="noreferrer" aria-label={`${name} documentation (opens in a new tab)`}><ArrowUpRight size={14} aria-hidden="true" /></a>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

        </div>

        <section id="contact" className="contact">
          <div className="container section contact-inner">
            <h2>Get in touch</h2>
            <div className="profile-copy">
              <p>Have a project in mind or want to talk about full-stack development? Send me an email.</p>
              <a className="contact-email" href={`mailto:${email}`}>{email}</a>
              <button className="button" type="button" onClick={copyEmail}>{copyStatus === "Email copied." ? "Copied" : "Copy email"}</button>
              <p className="copy-status" role="status">{copyStatus}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="container colophon">
        <p>© {new Date().getFullYear()} Sagar Tarak</p>
        <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </footer>

      <dialog ref={commandDialog} className="command-dialog" aria-labelledby="command-title" onClose={() => setQuery("")}>
        <div className="command-head">
          <h2 id="command-title">Quick actions</h2>
          <button className="button" type="button" onClick={() => commandDialog.current?.close()}>Close</button>
        </div>
        <label htmlFor="command-search">Search actions</label>
        <input id="command-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
        <ul>
          {commands.map((command) => (
            <li key={command.label}>
              {command.href ? (
                <a href={command.href} onClick={() => {
                  commandDialog.current?.close();
                  command.action?.();
                }}>{command.label}</a>
              ) : (
                <button type="button" onClick={() => {
                  commandDialog.current?.close();
                  command.action?.();
                }}>{command.label}</button>
              )}
            </li>
          ))}
        </ul>
        {commands.length === 0 && <p>No matching actions.</p>}
      </dialog>
    </>
  );
}
