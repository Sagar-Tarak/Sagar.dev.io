import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sagar Tarak | Full Stack Developer",
  description:
    "Sagar Tarak is a Full Stack Developer in Raipur, India, building enterprise ERP and finance systems with React.js, Node.js and TypeScript.",
};

export const viewport: Viewport = { themeColor: "#1b337a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={hostGrotesk.className}>{children}</body>
    </html>
  );
}
