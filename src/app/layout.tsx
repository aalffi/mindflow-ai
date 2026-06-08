import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MindFlow AI | Proactive AI Workspace & Productivity SaaS",
  description: "Supercharge your team's productivity and streamline workflows with MindFlow AI—the ultimate unified workspace for notes, task management, and automated neural sequences.",
  keywords: ["AI workspace", "SaaS productivity", "workflow automation", "team collaboration", "task management", "MindFlow AI"],
  authors: [{ name: "MindFlow AI Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030014] text-white">
        {children}
      </body>
    </html>
  );
}
