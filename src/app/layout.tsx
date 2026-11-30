import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sujal Neupane — Frontend, Full-Stack & Systems",
  description:
    "Swiss-editorial personal portfolio of Sujal Neupane. Building fast, tactile web interfaces, cross-platform Flutter apps, and resilient cloud infrastructure from Kathmandu, Nepal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F5F4F0] text-[#141413] antialiased selection:bg-[#141413] selection:text-[#F5F4F0]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
