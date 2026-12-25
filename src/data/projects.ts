// Plain public paths, so the same data works in both Next and Vite.
export interface Project {
  name: string;
  description: string;
  tags: string[];
  url: string;
  image: string;
}

export const projects: Project[] = [
  {
    name: "Thirty Six Studio",
    description: "Design agency website with animated layouts and scroll interactions.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    url: "https://thirtysixstudiodev.netlify.app/",
    image: "/work/Thirty6.webp",
  },
  {
    name: "Artisan Vista",
    description: "Digital art gallery with artisan portfolios and interactive previews.",
    tags: ["React", "Tailwind CSS", "REST API"],
    url: "https://artisanvista.netlify.app/",
    image: "/work/ArtisanVista.webp",
  },
  {
    name: "Spylt Clone",
    description: "Responsive, pixel-accurate e-commerce landing page with smooth GSAP animations.",
    tags: ["React", "JavaScript", "HTML", "CSS", "GSAP"],
    url: "https://spyltclone.netlify.app/",
    image: "/work/spylt.webp",
  },
  {
    name: "Freqhaus Studio",
    description: "A landing page for a sound production studio.",
    tags: ["React", "UI/UX", "Tailwind CSS"],
    url: "https://freqhausstudio.netlify.app/",
    image: "/work/freqhazz.webp",
  },
  {
    name: "Nimbus Landing Page",
    description: "Dark product landing page built with Next.js and TypeScript.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    url: "https://timbus.netlify.app/",
    image: "/work/nimbus.webp",
  },
];
