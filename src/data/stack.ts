import React from "react";
import {
  ReactIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  NodeIcon,
  NestIcon,
  PostgresIcon,
  NextIcon,
  TailwindIcon,
  AntDesignIcon,
  ZustandIcon,
  TanStackIcon,
  ExpressIcon,
  RestIcon,
  PrismaIcon,
  KyselyIcon,
  RedisIcon,
  SqlIcon,
  GitIcon,
  GitHubIcon,
  DockerIcon,
  PnpmIcon,
  NeovimIcon,
  LazyVimIcon,
} from "@/components/TechIcons";

export interface TechItem {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  url: string;
}

export interface StackCategory {
  category: string;
  items: TechItem[];
}

export const techStackData: StackCategory[] = [
  {
    category: "Working with",
    items: [
      { name: "React.js", icon: ReactIcon, url: "https://react.dev/" },
      { name: "TypeScript", icon: TypeScriptIcon, url: "https://www.typescriptlang.org/" },
      { name: "JavaScript", icon: JavaScriptIcon, url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "Node.js", icon: NodeIcon, url: "https://nodejs.org/" },
      { name: "NestJS", icon: NestIcon, url: "https://nestjs.com/" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Next.js", icon: NextIcon, url: "https://nextjs.org/" },
      { name: "React Native", icon: ReactIcon, url: "https://reactnative.dev/" },
      { name: "Tailwind CSS", icon: TailwindIcon, url: "https://tailwindcss.com/" },
      { name: "Ant Design", icon: AntDesignIcon, url: "https://ant.design/" },
      { name: "Zustand", icon: ZustandIcon, url: "https://zustand-demo.pmnd.rs/" },
      { name: "TanStack Query", icon: TanStackIcon, url: "https://tanstack.com/query/latest" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Express.js", icon: ExpressIcon, url: "https://expressjs.com/" },
      { name: "REST APIs", icon: RestIcon, url: "https://restfulapi.net/" },
      { name: "Prisma", icon: PrismaIcon, url: "https://www.prisma.io/" },
      { name: "Kysely", icon: KyselyIcon, url: "https://kysely.dev/" },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: PostgresIcon, url: "https://www.postgresql.org/" },
      { name: "Redis", icon: RedisIcon, url: "https://redis.io/" },
      { name: "SQL", icon: SqlIcon, url: "https://en.wikipedia.org/wiki/SQL" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: GitIcon, url: "https://git-scm.com/" },
      { name: "GitHub", icon: GitHubIcon, url: "https://github.com/" },
      { name: "Docker", icon: DockerIcon, url: "https://www.docker.com/" },
      { name: "pnpm", icon: PnpmIcon, url: "https://pnpm.io/" },
      { name: "Neovim", icon: NeovimIcon, url: "https://neovim.io/" },
      { name: "LazyVim", icon: LazyVimIcon, url: "https://www.lazyvim.org/" },
    ],
  },
];
