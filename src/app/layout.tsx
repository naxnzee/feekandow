import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "Feekandow | Frontend Developer",
  description:
    "Portfolio of Fiko Fernando. Frontend Developer passionate about building modern, responsive, and user-friendly web applications with Next.js and React.",

  keywords: [
    "Frontend Developer",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Portfolio",
    "Fiko Fernando",
    "Feekandow",
  ],

  authors: [{ name: "Fiko Fernando" }],

  creator: "Fiko Fernando",

  openGraph: {
    title: "Feekandow | Frontend Developer",
    description:
      "Personal portfolio showcasing modern web projects built with Next.js.",
    url: "https://feekandow.vercel.app",
    siteName: "Feekandow",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-white antialiased">
        <div className="noise" />
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}