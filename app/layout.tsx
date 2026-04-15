import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Playfair_Display,
  Source_Sans_3,
} from "next/font/google";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EduPulse",
    template: "%s | EduPulse",
  },
  description:
    "An editorial video coursebook platform for quizzes, flashcards, mental maps, and tests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${sourceSans.variable} ${jetBrainsMono.variable} h-full`}
    >
      <body className="min-h-full">
        <div className="relative flex min-h-screen flex-col">
          <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-end p-4 sm:p-6">
            <div className="pointer-events-auto">
              <ThemeToggle />
            </div>
          </div>
          {children}
        </div>
      </body>
    </html>
  );
}
