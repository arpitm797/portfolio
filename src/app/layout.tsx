import type { Metadata } from "next";
import { ConstellationBackground } from "@/components/constellation-background";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arpit Mishra | Full Stack Developer",
  description: "Portfolio of Arpit Mishra, a full stack developer building thoughtful web applications, collaboration tools, and AI-powered products.",
  openGraph: {
    title: "Arpit Mishra | Full Stack Developer",
    description: "Selected projects, technical skills, and ways to get in touch with Arpit Mishra.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ConstellationBackground />{children}</body></html>;
}
