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
  title: "InterviewAI - Ace Every Interview with AI",
  description: "Practice realistic technical and HR mock interviews powered by AI. Get real-time analysis, communication feedback, and tailored performance coaching.",
  metadataBase: new URL("https://interviewai.example.com"),
  openGraph: {
    title: "InterviewAI - Ace Every Interview with AI",
    description: "Practice realistic mock interviews. Receive instant AI feedback, communication suggestions, and boost your confidence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "InterviewAI - Ace Every Interview with AI",
    description: "Practice realistic mock interviews with instant AI feedback.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-50 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
