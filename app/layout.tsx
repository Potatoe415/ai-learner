import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ProgressProvider } from "@/lib/progress";
import SideNav from "@/components/SideNav";
import "./globals.css";

// Same type as Petit Path (sibling project), whose look this app follows.
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "AI Academy · AI integration in organisations",
  description: "Learn applied agentic AI step by step, from the agent loop to your own enterprise adoption plan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <ProgressProvider>
          <SideNav>{children}</SideNav>
        </ProgressProvider>
      </body>
    </html>
  );
}
