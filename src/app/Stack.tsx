import {
  siAntdesign,
  siExpress,
  siGit,
  siGithub,
  siGsap,
  siJavascript,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siReact,
  siRedux,
  siShadcnui,
  siTailwindcss,
  siTanstack,
  siTypescript,
} from "simple-icons";
import { skills } from "@/data/experience";
import { StackWater } from "./StackWater";

// Names match the resume list in experience.ts
const icons = {
  TypeScript: siTypescript,
  "JavaScript ES6+": siJavascript,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "ShadCN UI": siShadcnui,
  "Ant Design": siAntdesign,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  "Express.js": siExpress,
  PostgreSQL: siPostgresql,
  Redux: siRedux,
  "TanStack Table": siTanstack,
  GSAP: siGsap,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
};

const rest = skills.flatMap(({ items }) => items).filter((item) => !(item in icons));

/** Logo and name; `end` keeps the punctuation on the same line as the name. */
function Tool({ name, end = "" }: { name: keyof typeof icons; end?: string }) {
  return (
    <span className="whitespace-nowrap text-ink">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="currentColor"
        className="mr-[0.2em] inline-block h-[0.74em] w-[0.74em] align-[-0.03em]"
      >
        <path d={icons[name].path} />
      </svg>
      {name}
      {end}
    </span>
  );
}

export function Stack() {
  return (
    <section id="stack" className="tone-dark shell relative bg-paper pb-32 pt-24 text-ink sm:pb-52 sm:pt-32 [&>:not(:first-child)]:relative">
      <StackWater />
      <h2 className="title mb-10 sm:mb-14">What I work with</h2>
      {/* Only the tools are bright; the joining words stay quiet */}
      <p
        data-read
        className="text-[clamp(1.75rem,4.7vw,5.25rem)] font-medium leading-[1.2] tracking-[-0.035em] text-muted-ink"
      >
        I write <Tool name="TypeScript" /> and <Tool name="JavaScript ES6+" end="." /> I build screens in{" "}
        <Tool name="React.js" /> and <Tool name="Next.js" end="," /> styled with <Tool name="Tailwind CSS" end="," />{" "}
        <Tool name="ShadCN UI" /> and <Tool name="Ant Design" end="." /> Behind them run <Tool name="Node.js" end="," />{" "}
        <Tool name="NestJS" /> and <Tool name="Express.js" end="," /> with data in <Tool name="PostgreSQL" end="." />{" "}
        <Tool name="Redux" /> holds the state, <Tool name="TanStack Table" /> the rows, <Tool name="GSAP" /> the motion.
        I ship with <Tool name="Git" /> and <Tool name="GitHub" end="," /> and test APIs in{" "}
        <Tool name="Postman" />
        <i className="dot" aria-hidden="true" />
      </p>
      <p className="mt-14 max-w-[62ch] text-lg leading-normal text-muted-ink sm:mt-20 lg:ml-[calc((100%+2rem)/3)]">
        Also {rest.join(", ")}.
      </p>
    </section>
  );
}
