import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

export const ReactIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" aria-hidden="true" className={className} {...props}>
    <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
    <g stroke="#61dafb" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const TypeScriptIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true" className={className} {...props}>
    <rect width="128" height="128" rx="16" fill="#3178c6" />
    <path d="M68.5 73.1c1.5 2.6 3.6 4.6 6.3 6 2.7 1.4 6 2.1 9.8 2.1 3.2 0 5.8-.5 7.8-1.5 2-.9 3.5-2.2 4.4-3.8.9-1.6 1.4-3.4 1.4-5.4 0-2.3-.7-4.2-2.1-5.7-1.4-1.5-3.3-2.7-5.7-3.7-2.4-.9-5.4-1.9-8.9-2.9-4.8-1.4-8.8-3.1-12-5.1-3.2-2-5.7-4.4-7.4-7.3-1.8-2.8-2.6-6.2-2.6-10.1 0-4.6 1.3-8.6 3.8-12.1 2.5-3.5 6.1-6.1 10.6-8 4.5-1.9 9.9-2.8 16.1-2.8 5.7 0 10.8.8 15.3 2.5 4.5 1.7 8.2 4.2 11 7.6l-8.4 9.3c-2.3-2.6-5-4.5-8-5.8-3-1.3-6.4-1.9-10.2-1.9-3.2 0-5.8.5-7.8 1.5-2 .9-3.4 2.1-4.3 3.6-.9 1.5-1.3 3.2-1.3 5.1 0 2.2.7 4 2.1 5.4 1.4 1.4 3.3 2.6 5.7 3.5 2.4.9 5.3 1.9 8.8 2.8 4.8 1.4 8.8 3.1 12 5.1 3.2 2 5.7 4.5 7.4 7.4 1.7 2.9 2.6 6.4 2.6 10.4 0 4.6-1.3 8.8-3.9 12.4-2.6 3.7-6.2 6.5-10.9 8.5-4.7 2-10.2 3-16.6 3-6.6 0-12.4-1.1-17.5-3.2-5.1-2.1-9.3-5.3-12.5-9.6l8.8-8.7zm-40.4-38.3h-19.6v-12.9h53.7v12.9h-19.6v62.9h-14.5v-62.9z" fill="#ffffff" />
  </svg>
);

export const JavaScriptIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden="true" className={className} {...props}>
    <rect width="128" height="128" rx="16" fill="#f7df1e" />
    <path d="M72.2 88.5c1.4 2.5 3.5 4.6 6.3 6.1 2.8 1.5 6.1 2.3 9.9 2.3 3.1 0 5.6-.5 7.5-1.5 1.9-1 3.3-2.3 4.2-4 .9-1.7 1.3-3.6 1.3-5.7 0-2.3-.7-4.2-2-5.7s-3.2-2.7-5.5-3.7c-2.3-.9-5.1-1.8-8.5-2.8-4.6-1.3-8.4-2.9-11.4-4.8-3-1.9-5.3-4.2-6.9-6.9-1.6-2.7-2.4-5.9-2.4-9.6 0-4.3 1.2-8.1 3.6-11.4s5.7-5.8 9.9-7.6 9.2-2.7 15-2.7c5.4 0 10.2.8 14.5 2.4 4.3 1.6 7.8 4 10.5 7.2l-8 8.8c-2.2-2.5-4.8-4.3-7.7-5.5-2.9-1.2-6.1-1.8-9.7-1.8-3 0-5.5.5-7.4 1.4-1.9.9-3.2 2-4.1 3.4-.8 1.4-1.3 3-1.3 4.8 0 2 .6 3.7 1.9 5s3.1 2.4 5.4 3.3c2.3.8 5.1 1.8 8.4 2.7 4.6 1.3 8.5 2.9 11.5 4.9 3.1 1.9 5.5 4.3 7.1 7.1s2.5 6.1 2.5 10c0 4.4-1.2 8.3-3.7 11.7-2.5 3.4-6 6.1-10.4 8s-9.7 2.8-15.8 2.8c-6.3 0-11.8-1-16.7-3.1s-8.9-5.1-12-9.2l8.8-8.7zm-44.5 2.9c1.9 3.4 4.6 6 8.1 7.8 3.5 1.8 7.6 2.7 12.3 2.7 3.5 0 6.6-.5 9.4-1.6 2.8-1.1 5-2.7 6.6-4.9 1.6-2.1 2.4-4.8 2.4-7.9v-52.7h14.6v53c0 5.4-1.4 10.1-4.2 14-2.8 3.9-6.7 6.9-11.7 8.9-5 2-10.8 3-17.4 3-7.7 0-14.3-1.6-19.8-4.7-5.5-3.2-9.6-7.8-12.3-13.8l12-7.8z" fill="#000000" />
  </svg>
);

export const NodeIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={className} {...props}>
    <path d="M16 2.2l12.4 7.2v14.4L16 31 3.6 23.8V9.4L16 2.2z" fill="#339933" />
    <path d="M16 4.5L5.7 10.4v12.4L16 28.7l10.3-5.9V10.4L16 4.5z" fill="#222" />
    <path d="M16 11.5l5 2.9v5.8L16 23.1l-5-2.9v-5.8l5-2.9z" fill="#5FA04E" />
  </svg>
);

export const NestIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 256 256" aria-hidden="true" className={className} {...props}>
    <path d="M228.8 84.1c-2.3-13.1-9.9-24.8-21.2-32.4-11.4-7.6-25.2-10.4-38.6-7.8-13.2 2.6-24.8 10.6-32.1 22.1L128 80.5l-8.9-14.5c-7.3-11.5-18.9-19.5-32.1-22.1-13.4-2.6-27.2.2-38.6 7.8-11.3 7.6-18.9 19.3-21.2 32.4-2.4 13.1.9 26.6 8.9 36.9L128 232l91.9-111c8-10.3 11.3-23.8 8.9-36.9z" fill="#E0234E" />
  </svg>
);

export const PostgresIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M17.5 7.2c-.4-.5-1.2-1-2.2-1.3-.7-.2-1.6-.3-2.6-.3-1 0-2.3.2-3.3.6C8 6.8 6.9 7.7 6.4 8.7c-.5 1-.6 2.2-.4 3.4.3 1.7 1.3 3.3 2.7 4.3 1.1.8 2.4 1.3 3.7 1.4v2.2c0 .6.4 1 1 1s1-.4 1-1v-2.1c1.8-.2 3.4-1.1 4.5-2.5 1-1.3 1.4-2.9 1-4.5-.4-1.6-1.5-2.9-2.4-3.7z" fill="#4169E1" />
  </svg>
);

export const NextIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" aria-hidden="true" className={className} {...props}>
    <circle cx="90" cy="90" r="90" fill="#ffffff" />
    <path d="M149.508 157.438L69.147 54H54V125.979H66.974V69.898L139.383 162.775C142.923 161.166 146.309 159.381 149.508 157.438Z" fill="#000000" />
    <rect x="115" y="54" width="13" height="72" fill="#000000" />
  </svg>
);

export const TailwindIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.975 12 6.001 12z" fill="#38bdf8" />
  </svg>
);

export const AntDesignIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden="true" className={className} {...props}>
    <path d="M981.8 459.7L552.7 30.6c-22.1-22.1-57.9-22.1-80 0L43.6 459.7c-22.1 22.1-22.1 57.9 0 80l429.1 429.1c22.1 22.1 57.9 22.1 80 0l429.1-429.1c22.1-22.1 22.1-57.9 0-80zM512 858.6L165.4 512 512 165.4 858.6 512 512 858.6z" fill="#1890ff" />
    <path d="M512 256l181 181-181 181-181-181z" fill="#ff4d4f" />
  </svg>
);

export const ZustandIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M12 2C8 2 4.5 4.5 4.5 9c0 2.5 1 4.5 2.5 6 1 1 2.5 2 5 2s4-1 5-2c1.5-1.5 2.5-3.5 2.5-6 0-4.5-3.5-7-7.5-7z" fill="#443E38" stroke="#E07A5F" strokeWidth="1.5" />
    <circle cx="9" cy="8" r="1.5" fill="#E07A5F" />
    <circle cx="15" cy="8" r="1.5" fill="#E07A5F" />
    <path d="M10 12c1 .5 3 .5 4 0" stroke="#E07A5F" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const TanStackIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <circle cx="12" cy="12" r="10" fill="#FF4154" />
    <circle cx="12" cy="12" r="6" fill="#FFD15C" />
    <circle cx="12" cy="12" r="3" fill="#3B82F6" />
  </svg>
);

export const ExpressIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <text x="2" y="17" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="sans-serif">ex</text>
  </svg>
);

export const RestIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

export const PrismaIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M12.5 1.5L2.2 19.3c-.6 1 .1 2.2 1.3 2.2h17c1.2 0 1.9-1.2 1.3-2.2L14.5 1.5c-.6-1-1.4-1-2 0z" fill="#2D3748" stroke="#5A67D8" strokeWidth="1.5" />
    <path d="M12 4.5l6 14.5H6L12 4.5z" fill="#0C344B" />
  </svg>
);

export const KyselyIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <rect width="24" height="24" rx="4" fill="#0A0A0A" stroke="#52525b" strokeWidth="1" />
    <path d="M7 6v12M7 12l8-6M7 12l8 6" stroke="#00E599" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RedisIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M2 8l10-4 10 4-10 4L2 8z" fill="#DC382D" />
    <path d="M2 12l10 4 10-4v2l-10 4-10-4v-2z" fill="#B71C1C" />
    <path d="M2 16l10 4 10-4v2l-10 4-10-4v-2z" fill="#880E4F" />
  </svg>
);

export const SqlIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
  </svg>
);

export const GitIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M23.6 10.7l-9.3-9.3c-.8-.8-2.1-.8-2.9 0L9.2 3.6l3.7 3.7c.9-.3 1.9-.1 2.5.6.8.8.8 2 0 2.8-.8.8-2 .8-2.8 0-.6-.6-.8-1.5-.6-2.4L8.3 4.5.4 12.4c-.8.8-.8 2.1 0 2.9l9.3 9.3c.8.8 2.1.8 2.9 0l9.3-9.3c.8-.8.8-2.1 0-2.9z" fill="#F05032" />
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true" className={className} {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 1 0 0-3.3 1.66 1.66 0 0 0 0 3.3m1.39 9.74v-8.37H5.07v8.37h2.78z" />
  </svg>
);

export const DockerIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186m0 2.715h2.118a.186.186 0 00.186-.186V6.29a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.186H8.1a.185.185 0 00-.185.186v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.186-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185M23.76 9.89c-.365-2.096-2.125-3.32-3.843-3.238-.344.015-.688.084-1.02.203-.23.083-.45.195-.656.331-.383-.343-.842-.58-1.343-.695l-.17-.038v3.52c0 .41-.334.743-.744.743H1.47c-.205 0-.398.084-.543.23-.146.145-.227.34-.227.546v.38c.007.47.042.94.103 1.405.69 5.253 4.887 9.408 10.222 9.94 1.134.113 2.28.113 3.414 0 4.492-.448 8.243-3.486 9.593-7.77.29-.919.467-1.875.526-2.842.148-.066.29-.142.424-.228.608-.39 1.107-.932 1.45-1.576.452-.84.664-1.785.617-2.73" fill="#2496ED" />
  </svg>
);

export const PnpmIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <rect x="2" y="2" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="9" y="2" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="16" y="2" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="2" y="9" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="9" y="9" width="6" height="6" rx="1" fill="#4E4E4E" />
    <rect x="16" y="9" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="9" y="16" width="6" height="6" rx="1" fill="#F69220" />
    <rect x="16" y="16" width="6" height="6" rx="1" fill="#F69220" />
  </svg>
);

export const NeovimIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <path d="M4 3.5l6.5 17h3L7 3.5H4z" fill="#57A143" />
    <path d="M20 20.5l-6.5-17h-3L17 20.5h3z" fill="#019833" />
    <path d="M4 3.5l16 17" stroke="#16B0ED" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const LazyVimIcon: React.FC<IconProps> = ({ size = 14, className, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
    <rect width="24" height="24" rx="4" fill="#0F172A" />
    <text x="4" y="16" fill="#38BDF8" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Zz</text>
  </svg>
);
