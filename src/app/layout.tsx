import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexLearn — Student Dashboard",
  description:
    "A next-gen, highly animated education platform dashboard for students to track their learning progress, courses, and daily streaks.",
  keywords: ["education", "dashboard", "learning", "courses", "progress", "student"],
  authors: [{ name: "NexLearn" }],
  openGraph: {
    title: "NexLearn — Student Dashboard",
    description: "Track your courses and learning streak in real time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
