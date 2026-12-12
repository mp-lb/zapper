import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import React from "react";
import { PostHogAnalytics } from "./PostHogAnalytics";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zapper | The process manager for agents",
  description:
    "Declarative, stateful, isolated per worktree. Native processes and Docker containers, one yaml, one CLI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>
        <PostHogAnalytics />
        {children}
      </body>
    </html>
  );
}
