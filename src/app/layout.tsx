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
  metadataBase: new URL("https://basalt-landing-tau.vercel.app"),
  title: "Basalt — The AI agent for business operations",
  description:
    "Basalt reads every ticket, resolves what it can, and hands the rest to your team with full context.",
  keywords: [
    "AI agent",
    "customer support automation",
    "helpdesk AI",
    "ticket resolution",
  ],
  openGraph: {
    title: "Basalt — The AI agent for business operations",
    description:
      "Basalt reads every ticket, resolves what it can, and hands the rest to your team with full context.",
    url: "https://basalt-landing-tau.vercel.app",
    siteName: "Basalt",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basalt — The AI agent for business operations",
    description:
      "Basalt reads every ticket, resolves what it can, and hands the rest to your team with full context.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
